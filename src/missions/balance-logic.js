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
export function newBall(mode=0,target=-5,brakeCm=8){
  const x=mode===3?target:0;
  return {mode,x,v:0,goal:mode===0?5:x,angle:0,t:0,d:0,brakeCm,stopped:false,peak:0,hold:0,done:false,passed:false,history:[],confirmed:false};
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
export function integrate(s,dt,gain){
  const [,limit,distance]=requirements[s.mode];
  const n=Math.ceil(dt*240);
  for(let i=0;i<n&&!s.done;i++){
    const h=dt/n;
    s.t+=h;
    if(distance)advance(s,distance);
    const target=clamp((s.x-s.goal)*.020*gain+s.v*.0095,-.14,.14);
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
