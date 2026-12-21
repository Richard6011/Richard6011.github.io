// 对可控灯板逐像素处理。用合成画面隔离反光的影响，三维场地、灯位小窗与底盘使用同一份观测结果。
const size=56,radius=25;
const colors={'红灯':[249,45,29],'黄灯':[249,179,20],'绿灯':[14,249,95],'反光':[249,249,249]};
const pattern={'红灯':0,'黄灯':1,'绿灯':2,'反光':2};
function sample(name){
  const rgb=new Uint8ClampedArray(size*size*3*4);
  for(let i=0;i<3;i++)for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const d=Math.hypot(x-27.5,y-27.5)/radius,idx=(y*size*3+i*size+x)*4;
    if(d>1)continue;
    const on=pattern[name]===i;
    const color=on?colors[name]:[32,42,53],shade=1-.45*d*d;
    const core=d<.26&&on&&name==='绿灯';
    for(let j=0;j<3;j++)rgb[idx+j]=core?249:Math.round(color[j]*shade);
    rgb[idx+3]=255;
  }
  return rgb;
}
function isGreen(r,g,b){
  // 与 OpenCV HSV 的 H∈[40,100]、S≥80、V≥120 一致。白色高光没有饱和度，不能作为放行证据。
  const v=Math.max(r,g,b),delta=v-Math.min(r,g,b);
  if(v<120||255*delta<80*v)return false;
  const hue=v===g?60+30*(b-r)/delta:v===b?120+30*(r-g)/delta:30*(g-b)/delta;
  return hue>=40&&hue<=100;
}
export function largestRegion(mask,width){
  // 八邻域连通域。入栈时清零，避免同一个像素被多个相邻点反复加入。
  let best=0;
  for(let i=0;i<mask.length;i++){
    if(!mask[i])continue;
    const stack=[i];mask[i]=0;
    let count=0;
    while(stack.length){
      const here=stack.pop();count++;
      for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){
        const col=here%width+x,next=here+y*width+x;
        if(col>=0&&col<width&&mask[next]){stack.push(next);mask[next]=0}
      }
    }
    best=Math.max(best,count);
  }
  return best;
}
export function observeLamp(name){
  const pixels=sample(name),mask=new Uint8Array(size*size);
  const scores=[0,0,0];
  let count=0,area=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const d=Math.hypot(x-27.5,y-27.5)/radius;
    if(d<=.7)count++;
    for(let i=0;i<3;i++){
      const j=4*(y*3*size+i*size+x);
      const r=pixels[j],g=pixels[j+1],b=pixels[j+2];
      if(d<=.7)scores[i]+=Math.max(r,g,b);
      if(i===2&&d<=.9){
        area++;mask[y*size+x]=Number(isGreen(r,g,b));
      }
    }
  }
  return {pixels,size,scores:scores.map(s=>Math.round(100*s/(255*count))),area:Math.round(100*largestRegion(mask,size)/area)};
}
// 静态灯板只有四种测试输入，切换时取对应像素结果，不必每个渲染帧都重新遍历。
export const lamps=Object.fromEntries(Object.keys(colors).map(name=>[name,observeLamp(name)]));
