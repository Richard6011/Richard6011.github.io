// 取自 pi_upper/config/nav_topology.yaml 的调试坐标。保留起点、丁字口与中间两列十字路口。
export const nodes={'0_0':[0,-2],'0_J':[0,-1.4],'1_2':[-.4,-1.4],'1_3':[.4,-1.4]};
export const edges=[['0_0','0_J'],['0_J','1_2'],['0_J','1_3']];
export const stops=['1_2','2_1','3_1','4_1','5_1','5_2','5_3','5_4','4_4','3_4','2_4','1_3'];
for(let r=2;r<=5;r++)for(let c=1;c<=4;c++){
  const name=r+'_'+c;
  nodes[name]=[(c-2.5)*.8,(r-1)*.8-1.4];
  if(c>1)edges.push([r+'_'+(c-1),name]);
  if(r>2||c===2||c===3)edges.push([(r-1)+'_'+c,name]);
}
export const blocks=[null,['2_1','3_1'],['4_4','5_4']];

// 每条边代表一次路口间的行驶。移除被堵的通道后，按最少路段连接待访问点。
export function plan(block){
  const route=['0_0'];
  for(const end of [...stops,'0_0']){
    const queue=[[route.at(-1)]],seen=new Set(queue[0]);
    while(queue.length){
      const path=queue.shift(),here=path.at(-1);
      if(here===end){route.push(...path.slice(1));break}
      for(const edge of edges){
        if(!edge.includes(here)||block&&edge.every(n=>block.includes(n)))continue;
        const to=edge.find(n=>n!==here);
        if(!seen.has(to)){seen.add(to);queue.push([...path,to])}
      }
    }
  }
  return route;
}
export function startRun(block){
  return {route:plan(block),i:0,x:0,z:-2,yaw:0,turn:false,visits:0,done:false};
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
export function drive(s,dt,lookahead){
  // 路口先原地对正，直道上的角速度由 ω=vκ 决定，不能同时执行两套转向。
  const steps=Math.ceil(dt*120);
  for(let j=0;j<steps&&!s.done;j++){
    const h=dt/steps;
    const {angle,remaining,x,z,k}=pursuit(s,lookahead);
    if(s.turn){
      s.yaw+=Math.sign(angle)*Math.min(3.83*h,Math.abs(angle));
      s.turn=Math.abs(angle)>.012;
      continue;
    }
    if(remaining<.006){
      s.x=x;s.z=z;s.i++;s.turn=true;
      if(s.route[s.i]===stops[s.visits])s.visits++;
      s.done=s.i===s.route.length-1;continue;
    }
    s.yaw+=.42*k*h;
    s.x+=.42*h*Math.sin(s.yaw);s.z+=.42*h*Math.cos(s.yaw);
  }
}
