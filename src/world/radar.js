import {locations,stops,ferris} from '../data.js';

// 小地图固定朝北，用方位三角表示当前视线。所有距离与步行世界共用同一投影。
// 底图（底盘、环廊、六座桥与站点编号）只在尺寸变化时离屏烘焙一次，每帧仅叠画玩家方位箭头，
// 避免高刷屏幕上每秒数千次文字重绘与逐帧读取 clientWidth 触发的样式回流。
export function radar(){
  const el=document.querySelector('#radar'),c=el.getContext('2d');
  const inks=['#ff9855','#4adbb1','#ffd065','#ef8f94','#88e3ae','#8fbaff','#ffc9eb','#ffe082'];
  const base=document.createElement('canvas'),bc=base.getContext('2d');
  const dot=(ctx,x,y,r,color,fill=true)=>{
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
    if(fill){ctx.fillStyle=color;ctx.fill()}else{ctx.strokeStyle=color;ctx.stroke()}
  };
  let cachedSize=0,dirtySize=true,lastX=NaN,lastZ=NaN,lastA=NaN;
  window.addEventListener('resize',()=>{dirtySize=true});
  function bakeBase(size){
    base.width=base.height=size;
    const s=size/288;
    bc.setTransform(s,0,0,s,size/2,size/2);bc.clearRect(-144,-144,288,288);
    dot(bc,0,0,139,'#071c31cc');bc.lineWidth=2;dot(bc,0,0,137,'#ffefc688',false);
    const k=2.08;
    bc.lineWidth=10;dot(bc,0,0,38*k,'#385566',false);
    for(const {x,z} of locations){
      bc.beginPath();bc.moveTo(0,0);bc.lineTo(k*x,k*z);bc.stroke();
    }
    // 东北侧环廊引出通往摩天轮的小路，在小地图上清晰标明入口方向。
    const fDist=Math.hypot(ferris.x,ferris.z);
    bc.lineWidth=7;
    bc.beginPath();
    bc.moveTo(k*ferris.x*38/fDist,k*ferris.z*38/fDist);
    bc.lineTo(k*ferris.x,k*ferris.z);
    bc.stroke();
    bc.lineWidth=10;
    dot(bc,0,0,42,'#385566');dot(bc,0,0,21,'#18344e');
    stops.forEach(({x,z},i)=>{
      dot(bc,k*x,k*z,19,inks[i]);bc.fillStyle='#142635';bc.textAlign='center';bc.font='bold 21px Arial';
      bc.fillText(i+1,k*x,k*z+8);
    });
    bc.fillStyle='#fff1b3';bc.font='bold 16px Arial';bc.fillText('N',0,-118);
  }
  function draw(pos,front){
    if(dirtySize||!cachedSize){
      const css=el.clientWidth||144,dpr=Math.min(2.5,typeof devicePixelRatio==='number'?devicePixelRatio:1);
      const size=Math.max(288,Math.round(css*dpr));
      if(size!==cachedSize){
        cachedSize=size;
        el.width=el.height=size;
        bakeBase(size);
        lastX=NaN;
      }
      if(el.clientWidth>0)dirtySize=false;
    }
    const angle=Math.atan2(front.x,-front.z);
    // 站定且视线未明显转动时跳过重复提交，减少无意义的 2D 画布合成开销。
    if(Math.abs(pos.x-lastX)<.015&&Math.abs(pos.z-lastZ)<.015&&Math.abs(angle-lastA)<.004)return;
    lastX=pos.x;lastZ=pos.z;lastA=angle;
    const size=cachedSize,s=size/288,k=2.08;
    c.setTransform(1,0,0,1,0,0);
    c.clearRect(0,0,size,size);
    c.drawImage(base,0,0);
    c.setTransform(s,0,0,s,size/2,size/2);
    c.translate(pos.x*k,pos.z*k);c.rotate(angle);
    c.fillStyle='#c8ffed73';c.beginPath();c.moveTo(0,0);c.arc(0,0,49,-2.14,-1);c.fill();
    c.beginPath();c.moveTo(0,-16);c.lineTo(10,10);c.lineTo(0,6);c.lineTo(-10,10);c.closePath();
    c.lineWidth=4;c.strokeStyle='#143046';c.stroke();c.fillStyle='#fff';c.fill();
  }
  return draw;
}
