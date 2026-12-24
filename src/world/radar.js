import {locations,stops,ferris} from '../data.js';

// 小地图固定朝北，用方位三角表示当前视线。所有距离与步行世界共用同一投影。
export function radar(){
  const el=document.querySelector('#radar'),c=el.getContext('2d');
  const inks=['#ff9855','#4adbb1','#ffd065','#ef8f94','#88e3ae','#8fbaff','#ffc9eb','#ffe082'];
  const dot=(x,y,r,color,fill=true)=>{
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);
    if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.stroke()}
  };
  function draw(pos,front){
    // 同步高分屏物理像素尺寸，保持 288 逻辑坐标系不变，避免小地图线条与数字发虚。
    const css=el.clientWidth||144,dpr=Math.min(2.5,typeof devicePixelRatio==='number'?devicePixelRatio:1);
    const size=Math.max(288,Math.round(css*dpr));
    if(el.width!==size||el.height!==size){el.width=size;el.height=size}
    const s=size/288;
    c.setTransform(s,0,0,s,size/2,size/2);c.clearRect(-144,-144,288,288);
    dot(0,0,139,'#071c31cc');c.lineWidth=2;dot(0,0,137,'#ffefc688',false);
    const k=2.08;
    c.lineWidth=10;dot(0,0,38*k,'#385566',false);
    for(const {x,z} of locations){
      c.beginPath();c.moveTo(0,0);c.lineTo(k*x,k*z);c.stroke();
    }
    // 东北侧环廊引出通往摩天轮的小路，在小地图上清晰标明入口方向。
    const fDist=Math.hypot(ferris.x,ferris.z);
    c.lineWidth=7;
    c.beginPath();
    c.moveTo(k*ferris.x*38/fDist,k*ferris.z*38/fDist);
    c.lineTo(k*ferris.x,k*ferris.z);
    c.stroke();
    c.lineWidth=10;
    dot(0,0,42,'#385566');dot(0,0,21,'#18344e');
    stops.forEach(({x,z},i)=>{
      dot(k*x,k*z,19,inks[i]);c.fillStyle='#142635';c.textAlign='center';c.font='bold 21px Arial';
      c.fillText(i+1,k*x,k*z+8);
    });
    c.fillStyle='#fff1b3';c.font='bold 16px Arial';c.fillText('N',0,-118);
    c.translate(pos.x*k,pos.z*k);c.rotate(Math.atan2(front.x,-front.z));
    c.fillStyle='#c8ffed73';c.beginPath();c.moveTo(0,0);c.arc(0,0,49,-2.14,-1);c.fill();
    c.beginPath();c.moveTo(0,-16);c.lineTo(10,10);c.lineTo(0,6);c.lineTo(-10,10);c.closePath();
    c.lineWidth=4;c.strokeStyle='#143046';c.stroke();c.fillStyle='#fff';c.fill();
  }
  return draw;
}
