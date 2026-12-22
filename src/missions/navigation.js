import {nodes,segment,stops,plan,culverts,obstacles,tunnels} from './course.js';
import {acceptFront,inspect} from './inspection.js';

// 规划器只知道已封路段。前视检查独立读取场景物料，不能在起点提前知道障碍位置。
export function startRun(barriers=obstacles){
  const [x,z]=nodes['0_0'];
  return {route:plan(),i:0,x,z,yaw:0,turn:false,visited:new Set(),get visits(){return this.visited.size},done:false,clock:0,phase:'drive',
    objects:[...culverts,...barriers],closed:new Set(),crossed:new Set(),records:new Map(),
    frame:0,front:null,hits:0,nextFront:0,target:null,side:0,sides:[],occlusion:0,speed:0};
}
// 预览与行驶共用计算，暂停时拖动前视距离也能立即看到新的曲率。
// 先把前视点变换到车身坐标，再应用纯追踪公式 κ=2x/L²。到达路口前缩短前视距离。
export function pursuit(s,lookahead){
  if(s.done)return {angle:0,lateral:0,d:0,k:0};
  const [a,b]=nodes[s.route[s.i]],[x,z]=nodes[s.route[s.i+1]];
  const face=Math.atan2(x-a,z-b),diff=face-s.yaw,angle=Math.atan2(Math.sin(diff),Math.cos(diff));
  const sn=Math.sin(face),cs=Math.cos(face);
  const remaining=(x-s.x)*sn+(z-s.z)*cs;
  const lateral=(x-s.x)*cs-(z-s.z)*sn;
  const d=Math.min(lookahead,Math.max(.06,remaining));
  const error=lateral*Math.cos(diff)+d*Math.sin(diff);
  const k=s.turn?0:Math.max(-7,Math.min(7,2*error/(d*d+lateral*lateral)));
  return {angle,lateral,d,k,remaining,x,z};
}
// 10 Hz 取前视样本。用物料到车身轴线的投影模拟框底接地点，涵洞按入口、路障按底座中心计。
function front(s,road,p){
  if(s.clock<s.nextFront||s.target)return;
  s.nextFront=s.clock+.1;
  const object=s.objects.find(t=>t.id===road.id&&!s.records.has(t.id));
  if(!object)return;
  const isGate=object.kind==='涵洞',range=p.remaining-road.length/2-(isGate?.1:0);
  const distance=range*Math.cos(p.angle)-p.lateral*Math.sin(p.angle);
  const lateral=range*Math.sin(p.angle)+p.lateral*Math.cos(p.angle);
  const frame={object,kind:object.kind,distance,lateral,angle:p.angle,remaining:p.remaining,
    bottom:.26+.12/Math.max(.1,distance),score:Math.max(0,.96-Math.abs(lateral)-.16*distance)};
  s.front=frame;
  s.hits=acceptFront(frame)?s.hits+1:0;
  if(s.hits<3)return;
  s.target=object;s.elapsed=0;
  if(!isGate){
    s.phase='stop';s.speed=0;
  }else{
    s.phase='enter';s.sides=[];s.sample=null;s.candidate=null;
  }
}
function clearFrame(s){
  s.front=null;s.hits=0;s.nextFront=0;s.target=null;
}
function retreat(s,h,road,p){
  // 三帧封边后先制动，再沿原路退回上一个节点。只重新计算尚未执行的路线，保留巡逻和识别记录。
  if(s.phase==='stop'){
    s.elapsed+=h;
    if(s.elapsed>.55){s.phase='reverse';s.closed.add(road.id)}
    return;
  }
  const [x,z]=nodes[s.route[s.i]],d=Math.hypot(x-s.x,z-s.z);
  if(d<.002){
    s.x=x;s.z=z;s.speed=0;s.turn=true;s.phase='drive';
    s.route=plan(s.closed,s.route.slice(0,s.i+1));
    clearFrame(s);return;
  }
  s.speed=-.08;
  const step=Math.min(1,-s.speed*h/d);
  s.x+=(x-s.x)*step;s.z+=(z-s.z)*step;
  s.yaw+=Math.sign(p.angle)*Math.min(.4*h,Math.abs(p.angle));
}
function step(s,h,lookahead){
  s.clock+=h;
  const p=pursuit(s,lookahead),road=segment(s.route[s.i],s.route[s.i+1]);
  if(s.turn){
    s.yaw+=Math.sign(p.angle)*Math.min(3.83*h,Math.abs(p.angle));
    s.turn=Math.abs(p.angle)>.012;
    return;
  }
  if(s.phase==='reverse'||s.phase==='stop'){retreat(s,h,road,p);return}
  if(s.phase!=='drive'&&s.phase!=='enter'){inspect(s,h);return}
  if(s.phase==='drive')front(s,road,p);
  if(s.phase==='stop')return;
  if(s.phase==='enter'&&p.remaining<=road.length/2){
    s.speed=0;s.phase='settle';s.elapsed=0;return;
  }
  if(p.remaining<.002){
    s.x=p.x;s.z=p.z;s.i++;s.turn=true;s.speed=0;
    if(tunnels.has(road.id))s.crossed.add(road.id);
    // RFID 按实际过点顺序触发。同一标签经过多次只记一次，路口节点不计数。
    if(stops.includes(s.route[s.i]))s.visited.add(s.route[s.i]);
    s.done=s.i===s.route.length-1;
    clearFrame(s);return;
  }
  // 洞口减速。三维运动与右侧预览都使用相同曲率，角速度 ω=vκ。
  s.speed=s.phase==='enter'?.16:tunnels.has(road.id)?.25:s.hits?.21:.42;
  s.yaw+=s.speed*p.k*h;
  s.x+=s.speed*h*Math.sin(s.yaw);s.z+=s.speed*h*Math.cos(s.yaw);
}
export function drive(s,dt,lookahead){
  const steps=Math.ceil(dt*120);
  for(let j=0;j<steps&&!s.done;j++)step(s,dt/steps,lookahead);
}
// 从起点快进到真实事件，前序记录和封路决策一起重算，避免跳转后状态互相矛盾。
export function seekEvent(s,event,lookahead){
  for(let i=0;i<7200&&!s.done;i++){
    const road=segment(s.route[s.i],s.route[s.i+1]);
    if(event==='tunnel'&&tunnels.has(road.id)&&!s.turn&&pursuit(s,lookahead).remaining<.85)return;
    if(event==='scan'&&s.phase==='settle'||event==='block'&&s.phase==='stop')return;
    drive(s,.05,lookahead);
  }
}
