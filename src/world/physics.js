import { hallFloor } from './gallery-layout.js';
import { ferrisFloor, ferrisLayout } from './ferris-layout.js';
import {locations,hub,gallery,ferris} from '../data.js';

// 单位采用米和秒。行走、跑步、触屏、起跳和重力分别对齐参考站的主广场参数。
// 每个物理子步不超过 1/100 秒，8.4 m/s 冲刺时也不会一步穿过窄花坛。
export const motion={walk:4.65,run:8.4,touch:6.2,jump:9.65,gravity:20,eye:1.74,buffer:.17};
export const layout={plaza:20.5,ring:38,ringWidth:5.6,bridge:6.6,island:11.8,body:.32};
export const paths=locations.map(p=>({x:p.x/46,z:p.z/46}));
export const gardens=locations.map(p=>({
  x:14.7*Math.sin(p.angle+Math.PI/6),z:-14.7*Math.cos(p.angle+Math.PI/6)
}));
// 低矮的圆台提供真实落脚点。渲染、碰撞、登高都使用同一份尺寸。
// 四组顺着花坛下缘排成弧线，另两组靠东西轴。留出南北主路，避免连续走路被台阶挤向喷泉。
export const steps=gardens.flatMap(({x,z})=>[0,1,2].map(i=>{
  const side=Math.abs(z)<1;
  return {
    x:Math.sign(x)*(side?9.41:6.65+i*2.35),
    z:side?(i-1)*2.35:Math.sign(z)*(8.4+i*.59),
    radius:.95,height:.42+i*.46
  };
}));

export function floorAt(x,z) {
  const r=Math.hypot(x,z),pad=layout.body;
  if(r<1.4+pad)return Infinity;
  if(r<3.45)return .46;
  if(r<=layout.plaza-pad){
    if(r>12 && gardens.some(b=>(x-b.x)**2+(z-b.z)**2<2.51**2))return Infinity;
    if(r<16)for(const p of steps)if((x-p.x)**2+(z-p.z)**2<p.radius**2)return p.height;
    return 0;
  }
  if(Math.abs(r-layout.ring)<=layout.ringWidth/2-pad)return 0;
  if(r<layout.ring){
    // 先投影到桥的局部坐标，半宽扣除人物半径，否则相机会穿过栏杆。
    return paths.some(p=>x*p.x+z*p.z>0 && Math.abs(x*p.z-z*p.x)<layout.bridge/2-pad)?0:Infinity;
  }
  // 只在环廊外沿检测东侧展厅和东北侧摩天轮小路，沿环廊直走时不碰到建筑边界。
  if(x>39&&Math.abs(z)<10)return hallFloor(x,z,pad);
  if(x>16&&z<-31){
    const h=ferrisFloor(x,z,pad);
    if(h!==Infinity)return h;
  }
  for(const p of locations){
    const a=x-p.x,b=z-p.z,d=Math.hypot(a,b);
    if(d>layout.island-pad)continue;
    if(d<1.86)return Infinity;
    // 各站的后景布置在装置背后。给检修道留出侧向空间，同时阻止穿过布景。
    const along=(a*p.x+b*p.z)/46, across=(a*p.z-b*p.x)/46;
    if(along>4.35||Math.abs(across)>8.85)return Infinity;
    return 0;
  }
  return Infinity;
}

export function spawn(site=hub){
  // 起点略偏西，正前方可直达 AIC。避开正中的轨道仪，第一次按 W 就能走完整座桥。
  const d=site===hub?10.2:site===gallery?9:site===ferris?ferrisLayout.spawnDist:6.55;
  const x=site===hub?-5.3:site.x-Math.sin(site.angle)*d,z=site.z+Math.cos(site.angle)*d;
  const goal=site===hub?locations[0]:site;
  return {x,z,yaw:Math.atan2(x-goal.x,z-goal.z),y:0,vy:0,ground:true,buffer:0,grace:0,stride:0};
}
export function queueJump(p){p.buffer=motion.buffer}
function stepAxis(p,dx,dz) {
  const h=floorAt(p.x+dx,p.z+dz);
  // 超过鞋底高度的台阶必须跳上去。离开高台时保留短暂的起跳宽限。
  if(h>p.y+.12)return;
  p.x+=dx;p.z+=dz;
  if(p.ground&&h<p.y-.12){p.ground=false;p.grace=.09}
}

// 按键只决定当前意图，所有距离按 dt 积分。空中不允许二段跳，长按空格落地自动连跳。
export function advance(p,dt,dx,dz,speed,held){
  const scale=speed/Math.max(1,Math.hypot(dx,dz));
  const n=Math.max(1,Math.ceil(dt*100)),h=dt/n;
  const x=p.x,z=p.z;
  for(let i=0;i<n;i++){
    if((held||p.buffer>0)&&(p.ground||p.grace>0)){
      p.vy=motion.jump;p.ground=false;p.buffer=0;p.grace=0;
    }
    p.buffer=Math.max(0,p.buffer-h);p.grace=Math.max(0,p.grace-h);
    stepAxis(p,dx*scale*h,0);stepAxis(p,0,dz*scale*h);
    const floor=floorAt(p.x,p.z);
    if(!p.ground){
      p.y+=p.vy*h-.5*motion.gravity*h*h;
      p.vy-=motion.gravity*h;
      if(p.y<=floor&&p.vy<=0){p.ground=true;p.vy=0}
    }
    if(p.ground)p.y=floor;
  }
  const travel=Math.hypot(p.x-x,p.z-z);
  p.stride+=travel*2;
  return travel;
}

// 每一批指针事件只消费一次。异常的大跳变通常来自锁定时的光标重定位。
export function lookAngle(dx,dy,sensitivity,dt) {
  const t=Math.max(1/144,Math.min(dt,1/40));
  const x=dx*.0018*sensitivity, y=dy*.00135*sensitivity;
  const damp=Math.max(1,Math.abs(x)/(8.4*t),Math.abs(y)/(3.6*t));
  return [x/damp,y/damp];
}
