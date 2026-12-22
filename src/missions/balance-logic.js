const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
export const lap=3+Math.PI;

// 来自 orangepi_26h/calibration/config.json。零点不在两端正中，按 vision.py 先做投影再分段换算。
export function projectBall(x,y){
  const project=(a,b)=>((a-98)*539-(b-260)*3)/(539*539+9);
  const t=clamp(project(x,y),0,1),zero=project(372,261);
  return t<=zero?12.5*(t/zero-1):12.5*(t-zero)/(1-zero);
}
// 以 A 为起点、顺时针量取弧长。+X 为车头，Z 向下，三维绕 Y 的旋转与平面角方向相反。
export function trackAt(distance){
  const d=distance%lap;
  if(d<1.5)return [-.75+d,-.5,0];
  if(d<1.5+Math.PI/2){
    const a=(d-1.5)*2;
    return [.75+.5*Math.sin(a),-.5*Math.cos(a),-a];
  }
  if(d<3+Math.PI/2)return [.75-(d-1.5-Math.PI/2),.5,-Math.PI];
  const b=(d-3-Math.PI/2)*2;
  return [-.75-.5*Math.sin(b),.5*Math.cos(b),-Math.PI-b];
}
export const requirements=[
  ['静止折返',5,0],['A → B',8,1.5],['整圈居中',30,lap],['指定位置',30,lap],['单圈停车',20,lap]
];
// 参考 vision.py 的五帧速度估计与 α-β 跟踪。输入仅为模拟相机的球心测量，控制器不直接读取物理真值。
export function trackBall(filter,x,t,delay){
  const window=filter.samples;
  window.push({x,t});if(window.length>5)window.shift();
  const dt=t-filter.last;
  if(window.length>1&&dt>0){
    const raw=(x-window[0].x)/(t-window[0].t);
    filter.v+=.25*(raw-filter.v);
    const prior=filter.x+filter.v*dt;
    filter.residual=x-prior;
    filter.x=prior+.65*filter.residual;
    filter.v+=.12*filter.residual/dt;
  }else filter.x=x;
  filter.last=t;
  // 延迟外推最多 80 ms，长延迟时不让单次异常速度把预测点推离凹槽。
  filter.predicted=clamp(filter.x+filter.v*Math.min(.08,delay),-12.5,12.5);
}
export function axisDistance(x,y){
  return Math.abs(3*(x-98)+539*(y-260))/Math.hypot(539,3);
}
export function newBall(mode=0,target=-5,brakeCm=8){
  const x=mode===3?target:0;
  const filter={x,v:0,last:0,samples:[],predicted:x,residual:0};
  return {filter,pending:[],nextSample:0,command:0,mode,x,v:0,goal:mode===0?5:x,angle:0,t:0,d:0,brakeCm,stopped:false,peak:0,hold:0,done:false,passed:false,history:[],confirmed:false};
}
// 停车实验采用匀减速模型。巡航速度和减速度为演示参数，允许越过 A 点，
// 不把路程裁剪到一整圈，否则任意刹车时机都会得到零误差。
function advance(s,distance){
  const speed=.34,braking=.72;
  if(s.mode!==4){s.d=Math.min(distance,s.t*speed);return}
  const start=lap-s.brakeCm/100;
  const duration=clamp(s.t-start/speed,0,speed/braking);
  s.d=Math.min(start,s.t*speed)+speed*duration-.5*braking*duration**2;
  s.stopped=duration>=speed/braking;
}
// 前端教学模型。位置误差给出期望倾角，有限带宽的舵机追踪该角度。实心球无滑滚动的加速度为 5g sinθ / 7。
export function integrate(s,dt,gain,delay=.033){
  const [,limit,distance]=requirements[s.mode];
  const n=Math.ceil(dt*240);
  for(let i=0;i<n&&!s.done;i++){
    const h=dt/n;
    s.t+=h;
    if(distance)advance(s,distance);
    // 60 Hz 采样、延迟交付。真实闭环同时受旧帧和舵机滞后影响，不能把未来球心提前反馈。
    if(s.t>=s.nextSample){
      s.pending.push({t:s.t,x:s.x});
      s.nextSample+=1/60;
    }
    while(s.pending.length&&s.pending[0].t<=s.t-delay){
      const sample=s.pending.shift();
      trackBall(s.filter,sample.x,sample.t,s.t-sample.t);
    }
    const target=clamp((s.filter.predicted-s.goal)*.020*gain+s.filter.v*.0095,-.14,.14);
    s.command=target;
    s.angle+=(target-s.angle)*(1-Math.exp(-h/.048));
    const vibration=distance?8*Math.sin(5*s.t)+2.8*Math.cos(12*s.t):0;
    s.v+=(-700.7*Math.sin(s.angle)-.52*s.v+vibration)*h;
    s.x+=s.v*h;
    if(Math.abs(s.x)>12){s.x=clamp(s.x,-12,12);s.v*=-.24}
    const error=Math.abs(s.x-s.goal);
    if(s.mode===0){
      // 复现任务调度器的滞回：进入 ±0.6 cm 后保持 150 ms，超过 ±0.9 cm 才重置。
      if(error<=.6||s.hold>0&&error<=.9)s.hold+=h;
      else s.hold=0;
      s.peak=Math.max(s.peak,s.x-5,-5-s.x);
      if(s.hold>=.15&&s.goal===5){s.goal=-5;s.hold=0}
      if(s.goal===-5&&s.hold>=.15)s.confirmed=true;
      if(s.confirmed)s.peak=Math.max(s.peak,error);
    }else s.peak=Math.max(s.peak,error);
    if(!s.history.length||s.t-s.history.at(-1)[0]>=.025){
      s.history.push([s.t,s.x,s.goal]);if(s.history.length>240)s.history.shift();
    }
    const finished=s.mode===4?s.stopped:distance>0&&s.d>=distance;
    if(s.t>=limit||finished){
      s.done=true;
      if(s.mode===0)s.passed=s.confirmed&&s.peak<=1;
      else if(s.mode===4)s.passed=s.stopped&&Math.abs(s.d-lap)<=.02;
      else s.passed=finished&&s.peak<=1;
    }
  }
}
