import {Color} from 'three';

// 三个权重始终和为 1。连续按 N 时从当前画面重新出发，不会先跳到上次切换的终点。
export function createPeriodBlend(apply){
  const weights=[0,0,0],start=[0,0,0];
  const temp=new Color();
  let target=-1,progress=1;
  const mix=(a,b,c)=>a*weights[0]+b*weights[1]+c*weights[2];
  function tint(color,a,b,c){
    // Three 的灯光、雾色和材质都在线性空间工作，先解码三个色值再加权。
    color.set(a).multiplyScalar(weights[0]);
    color.add(temp.set(b).multiplyScalar(weights[1]));
    color.add(temp.set(c).multiplyScalar(weights[2]));
  }
  function sample(t){
    const k=t*t*(3-2*t);
    for(let i=0;i<3;i++)weights[i]=start[i]*(1-k)+(i===target?k:0);
    apply(weights,mix,tint);
  }
  function select(index,instant=false){
    if(target===index&&!instant)return;
    progress=target<0||instant?1:0;
    target=index;
    for(let i=0;i<3;i++)start[i]=weights[i];
    if(progress===1)sample(1);
  }
  function advance(dt){
    if(progress===1)return;
    // 用场景时钟而非墙钟计时，暂停时与镜头一起冻结。稳态不再计算光色。
    progress=Math.min(1,progress+dt/1.15);
    sample(progress);
  }
  return {select,advance};
}
