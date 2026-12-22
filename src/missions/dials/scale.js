// 源于项目 No.9011 的 600×600 规则参考图和现场第 86 帧。图像坐标向下为正，
// 角度从右方顺时针增加。温度越过 360°，湿度起点是负角，两根针不能共用零点。
export const scales=[
  {center:[299.3,317.1],field:[299,294],radius:235,min:-30,step:1,
    marks:[149.3,179.1,205.8,233.3,264.6,295.5,327.6,357.8,387.9]},
  {center:[307.3,443.4],field:[305,432],radius:96,min:0,step:2,
    marks:[-48.7,-17.5,13,43,73,102,131,160,190,218,240]}
];
export const rad=Math.PI/180;

// 同一对主刻线内线性插值，避免用整圈平均刻度掩盖照片透视和双盘量程的差异。
export function direction(scale,value){
  const u=(value-scale.min)/10,i=Math.min(scale.marks.length-2,Math.floor(u));
  return scale.marks[i]+(u-i)*(scale.marks[i+1]-scale.marks[i]);
}
export function reading(scale,degrees){
  const {marks,min,step}=scale;
  const a=degrees+360*Math.round(((marks[0]+marks.at(-1))/2-degrees)/360);
  if(a<marks[0]-1e-6||a>marks.at(-1)+1e-6)return null;
  const i=Math.max(1,marks.findIndex(x=>x>=a-1e-6));
  const value=min+10*(i-1+(a-marks[i-1])/(marks[i]-marks[i-1]));
  return Math.round(value/step)*step||0;
}

// 现场照略有倾斜，用原项目单应矩阵把参考刻度投到现场，对实测轴帽重新求方位。
// 只校准这两张已知裁图，不把固定轴心用于任意上传照片。
export function calibrated(scale,field){
  if(!field)return scale;
  const [cx,cy]=scale.field;
  const marks=scale.marks.map(a=>{
    const x=scale.center[0]+scale.radius*Math.cos(a*rad),y=scale.center[1]+scale.radius*Math.sin(a*rad);
    const w=1-.0000730024114*x-.000209379759*y;
    const u=(.884422644*x-.0538688913*y+23.3292592)/w;
    const v=(.0633254513*x+.860914165*y-12.0700398)/w;
    const angle=Math.atan2(v-cy,u-cx)/rad;
    return angle+360*Math.round((a-angle)/360);
  });
  return {...scale,marks,center:scale.field};
}

// 从轴帽外侧沿候选方向扫描，比较针身与两侧的局部亮度。只在中段累积证据，
// 既避开黑色轴帽和短尾，也减少文字、刻度和外圈彩带造成的误判。
export function detectHand(pixels,scale){
  const [x,y]=scale.center,r=scale.radius;
  function light(x,y){
    const k=(Math.round(y)*600+Math.round(x))*4;
    return (pixels[k]+pixels[k+1]*2+pixels[k+2])/4;
  }
  let best=0,angle=null;
  for(let a=scale.marks[0];a<=scale.marks.at(-1);a+=.25){
    const dx=Math.cos(a*rad),dy=Math.sin(a*rad);
    let score=0;
    for(let j=0;j<40;j++){
      const d=r*(.32+j*.0105),u=x+d*dx,v=y+d*dy;
      const mid=light(u,v),side=(light(u+dy*10,v-dx*10)+light(u-dy*10,v+dx*10))/2;
      score+=Math.max(0,Math.min(100,side-mid,140-mid));
    }
    if(score>best){best=score;angle=a}
  }
  return best<40*28?null:{angle,value:reading(scale,angle)};
}
