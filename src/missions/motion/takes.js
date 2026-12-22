import turn from './turn.json' with {type:'json'};
import step from '../clip.json' with {type:'json'};
import {decode,interpolate,interval} from './record.js';

// 片段名描述画面中的动作。书签按各自 BVH 的原始零基帧号保存，不裁掉起点或等待段。
function take(clip,options){
  const frames=decode(clip),smooth=interpolate(frames);
  const repeated=frames.filter((p,i)=>i&&p.every((v,j)=>v.equals(frames[i-1][j]))).length;
  return {...options,frames,smooth,repeated,duration:(frames.length*interval).toFixed(1)};
}
export const takes=[
  take(turn,{title:'展臂转身',date:'2026.07.17',start:463,yaw:1.77,probe:2,
    cues:[[0,'起势'],[69,'抬臂'],[463,'展臂'],[560,'转身'],[694,'侧伸']]}),
  take(step,{title:'交替抬膝',date:'2026.07.18',start:0,yaw:2.81,probe:6,
    cues:[[0,'起步'],[99,'摆臂'],[198,'右膝'],[384,'展臂'],[450,'左膝']]})
];

// 开始时正面看展臂，转身时略滞后移到侧前方。镜头由帧号决定，暂停、逐帧和倒拖定位一致。
export function viewYaw(take,frame){
  if(take!==takes[0])return take.yaw;
  const t=Math.max(0,Math.min(1,(frame-516)/224));
  return take.yaw-1.36*t*t*(3-2*t);
}

// 连续航向以第一帧肩线为基准。跨过 ±π 时取最短增量，避免转身时角度突然多转一圈。
export function bearing(points){
  const left=points[4],right=points[7];
  return Math.atan2(left.z-right.z,right.x-left.x);
}

export function heading(source){
  let previous=0,total=0;
  return source.map((points,i)=>{
    const angle=bearing(points);
    const delta=angle-previous;
    if(i)total+=Math.atan2(Math.sin(delta),Math.cos(delta));
    previous=angle;
    return total*180/Math.PI;
  });
}

// 选中的实录可逐帧完整回放。广场只展示展臂至转身这段，按来回方向平滑循环，避免首尾瞬移。
export function exhibitPose(seconds){
  const {start,smooth}=takes[0],span=smooth.length-1-start;
  const tick=Math.round(seconds/interval)%(2*span);
  return smooth[start+span-Math.abs(span-tick)];
}
