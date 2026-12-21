import {route,classifyLight,confirmFrame} from '../logic.js';
import {lamps} from './signal.js';
import {parkingSpeed} from './parking.js';

// 路线坐标来自项目本地 A_left / B_straight。禁行牌设在岔路，改变后必须从起点重新跑。
const straight=[
  [0,0],[1.085,0],[2.79,0],[3.44,0],[3.44,.58],[3.44,1.204],
  [3.44,1.87],[3.44,2.512],[3.44,3.424],[2.493,3.424],[1.807,3.424],
  [1.807,1.204],[2.7,1.204],[1.807,1.204],[1.807,1.828],[1.807,3.424],
  ...route.slice(15)
];
// 两条路线的同一任务共用镜头和判据。按物料位置朝向目标，末段横移时车头继续朝向停车区。
const sequenceB=[0,1,2,3,4,5,13,12,11,10,9,7,6,7,8,9,15,16,17,18,19,20];
export const tasks=[
  ['起点','home'],['第一处信号灯','light'],['A 街入口','people'],['转入 A 街','turn'],
  ['A 街人偶','people'],['识别禁行牌','sign'],['双向人偶','people'],['内街转弯','turn'],
  ['B 街与第二处信号灯','light'],['站房路口','turn'],['双针与数显仪表','meter'],
  ['D 楼转角','turn'],['D 楼异常温度','heat'],['B 街人偶','people'],['返回车场','turn'],
  ['一号车位','plate'],['二号车位与垃圾桶','trash'],['双楼火点与三号车位','fire'],
  ['楼宇复核与录像','fire'],['电动车计数','bike'],['泊车完成','end']
];
export function itinerary(branch){
  return (branch?straight:route).map(([u,v],i)=>{
    const key=branch?sequenceB[i]:i,[title,kind]=tasks[key];
    return {x:1.7-u,z:v-1.71,key,title,kind};
  });
}
// 赛题灯序以模拟秒计时，倍速只影响播放，不改变 10 / 15 / 3 秒各阶段比例。
export function signalAt(t,mode=0){
  const phase=t%28;
  if(mode)return ['','红灯','绿灯','反光','黄灯'][mode];
  return phase<10?'红灯':phase<25?'绿灯':'黄灯';
}
const shortest=d=>Math.atan2(Math.sin(d),Math.cos(d));
const heading=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
// 先看楼面再回头看车位。P17 留出五层分解的播放时间，镜头、标注和车头共用切换时刻。
const turnTime=key=>key===17?8.4:key===18?3.2:1.65;
export const facingBack=s=>s.wait>turnTime(s.points[s.index].key);
export function patrol(branch=0){
  const points=itinerary(branch);
  const state={points,branch,mode:0,index:0,x:0,z:0,yaw:0,clock:0,phase:'hold',wait:0,frame:null,done:false};
  function aim(){
    const {key}=points[state.index];
    const next=points[state.index+1];
    // 同一航点在街道两侧都有任务时先转向一侧、再转向另一侧。
    const second=facingBack(state);
    const views={0:-Math.PI/2,1:-Math.PI/2,2:0,4:Math.PI/2,5:branch?Math.PI/2:0,
      6:second?0:Math.PI,8:state.wait<1.1?-Math.PI/2:0,10:Math.PI,12:Math.PI/2,13:Math.PI/2,
      15:Math.PI/2,16:second?-Math.PI/2:Math.PI/2,17:second?Math.PI/2:-Math.PI/2,
      18:second?Math.PI/2:-Math.PI/2,19:Math.PI/2,20:-Math.PI/2};
    return views[key]??heading(points[state.index],next);
  }
  function jump(i){
    const point=points[i];
    Object.assign(state,{index:i,x:point.x,z:point.z,phase:'hold',wait:0,frame:null,done:false});
    state.yaw=aim();
  }
  function parking(){
    // 录像起点在原路线的 P18（另一条路线为 P19），保留横移前的短暂停顿。
    jump(points.findIndex(p=>p.key===18));
    state.wait=turnTime(18)+.01;
    state.yaw=aim();
  }
  function step(dt){
    if(state.done)return;
    state.clock+=dt;
    const here=points[state.index],next=points[state.index+1];
    const face=state.phase==='hold'?aim():here.key>=15&&here.key<=18?Math.PI/2:heading(here,next);
    const delta=shortest(face-state.yaw);
    state.yaw+=Math.sign(delta)*Math.min(Math.abs(delta),dt*3.68);
    if(Math.abs(delta)>.02)return;
    if(state.phase==='hold'){
      state.wait+=dt;
      if(!next){state.done=true;return}
      if(here.kind==='light'){
        if(here.key===8&&state.wait<1.15)return;
        const ms=state.clock*1000;
        if(!state.frame||ms-state.frame.ms>=120){
          const {scores,area}=lamps[signalAt(state.clock,state.mode)];
          state.frame=confirmFrame(state.frame,classifyLight(scores,area).label,ms);
        }
        if(state.frame.label!=='绿灯'||!state.frame.confirmed||state.wait<.88)return;
      }else{
        const hold=here.kind==='turn'?.16:here.key===0?.38:[6,16,17,18].includes(here.key)?turnTime(here.key)+1.61:1.66;
        if(state.wait<hold)return;
      }
      state.phase='move';
    }else{
      const dist=Math.hypot(next.x-state.x,next.z-state.z),move=dt*(here.key===18?parkingSpeed:.55);
      if(dist<=move){
        const yaw=state.yaw;jump(state.index+1);state.yaw=yaw;
      }else{
        state.x+=(next.x-state.x)*move/dist;state.z+=(next.z-state.z)*move/dist;
      }
    }
  }
  jump(0);
  return {
    state,jump,parking,
    setMode(mode){state.mode=mode;state.frame=null},
    update(dt){
      // 离散取样和旋转在同一小步中执行，低帧率时也要等两帧绿灯。
      const n=Math.ceil(dt*60);
      for(let i=0;i<n;i++)step(dt/n);
    }
  };
}
