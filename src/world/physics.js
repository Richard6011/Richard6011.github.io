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

export function spawn(site=hub,portrait=false){
  const d=site===gallery?9:site===ferris?ferrisLayout.spawnDist:6.55;
  let x=site.x-Math.sin(site.angle)*d,z=site.z+Math.cos(site.angle)*d;
  let yaw=Math.atan2(x-site.x,z-site.z);
  if(site===hub){
    // 横屏让喷泉和摩天轮分居北桥两侧。竖屏退至花坛内侧，略朝池心偏转，
    // 留出轨道仪轮廓；沿池沿滑行后仍能直达北桥，不需要手动修正摇杆。
    x=portrait?3.6:4.5;
    z=portrait?14.2:10.5;
    yaw=portrait?.105:Math.atan2(x-locations[0].x,z-locations[0].z);
  }
  return {x,z,yaw,y:0,vy:0,ground:true,buffer:0,grace:0,stride:0};
}
export function queueJump(p){p.buffer=motion.buffer}

const SLIDE_MAX=1.32; // 约 75.6°：斜贴圆弧与 60° 栈桥平滑滑行，正面撞墙则稳稳停住。
const SLIDE_PROBE=[.18,.36,.54,.72,.9,1.08,1.22,SLIDE_MAX];

function commitStep(p,x,z,h){
  p.x=x;p.z=z;
  // 离开高台时保留短暂起跳宽限，避免刚跨出边缘就按不出跳。
  if(p.ground&&h<p.y-.12){p.ground=false;p.grace=.09}
}

// 广场外沿、喷泉、花坛、跳台与环廊均为圆弧，四座栈桥呈 60° 斜角。
// 旧版按 X/Z 拆轴试探会在圆弧与斜桥边沿抖动成折线锯齿（帧间速度剧烈跳变）；
// 改为直走优先、遇阻后沿两侧二分搜索最小切线偏转角并按 cos(α) 投影步长，实现全向顺滑贴边。
function slideStep(p,sx,sz){
  const len=Math.hypot(sx,sz);
  if(len<1e-9)return;
  const directH=floorAt(p.x+sx,p.z+sz);
  // 超过鞋底高度的台阶必须跳上去。
  if(directH<=p.y+.12){commitStep(p,p.x+sx,p.z+sz,directH);return}
  const base=Math.atan2(sz,sx);
  const search=dir=>{
    let prev=0;
    for(const a of SLIDE_PROBE){
      const step=len*Math.cos(a),ang=base+dir*a;
      const nx=p.x+Math.cos(ang)*step,nz=p.z+Math.sin(ang)*step;
      const h=floorAt(nx,nz);
      if(h<=p.y+.12){
        let lo=prev,hi=a,bestX=nx,bestZ=nz,bestH=h;
        for(let k=0;k<4;k++){
          const mid=(lo+hi)*.5,ms=len*Math.cos(mid),ma=base+dir*mid;
          const mx=p.x+Math.cos(ma)*ms,mz=p.z+Math.sin(ma)*ms;
          const mh=floorAt(mx,mz);
          if(mh<=p.y+.12){hi=mid;bestX=mx;bestZ=mz;bestH=mh}else lo=mid;
        }
        return {angle:hi,x:bestX,z:bestZ,h:bestH};
      }
      prev=a;
    }
    return null;
  };
  const pos=search(1),neg=search(-1);
  // 正面撞墙或正对圆台中心（左右偏转角对称）时，只沿原方向贴近墙面，不向单侧莫名滑偏。
  if((!pos&&!neg)||(pos&&neg&&Math.abs(pos.angle-neg.angle)<.03)){
    let lo=0,hi=1,bestX=p.x,bestZ=p.z,bestH=floorAt(p.x,p.z);
    for(let k=0;k<3;k++){
      const mid=(lo+hi)*.5,mx=p.x+sx*mid,mz=p.z+sz*mid,mh=floorAt(mx,mz);
      if(mh<=p.y+.12){lo=mid;bestX=mx;bestZ=mz;bestH=mh}else hi=mid;
    }
    if(lo>0)commitStep(p,bestX,bestZ,bestH);
    return;
  }
  const pick=!neg||(pos&&pos.angle<neg.angle)?pos:neg;
  commitStep(p,pick.x,pick.z,pick.h);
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
    slideStep(p,dx*scale*h,dz*scale*h);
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
