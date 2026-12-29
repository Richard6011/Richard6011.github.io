import { computePixelRatio } from '../world/resolution.js';
import { renderStarryFrame, starryPixelRatio } from './starry.js';

// 三组调色同时用于远景、车身环境光与雾。
// 星夜环线（索引 2）改用深群青、午夜蓝与克制暖琥珀星光，避免高饱和亮青带来的廉价荧光感。
export const panoramas=[
  {name:'晴空海岸',sky:['#1065b5','#5299ea','#bbdfff','#fff7ce'],glow:'#fff2ac',cloud:['#fffef2','#cef3ff','#89c8ee'],sea:['#7cb4ed','#226abb','#153d82'],land:['#9ebcde','#638fcd','#385e9e'],fill:0xd6ecff,sun:0xfff1d9,fog:0xb7e4f6},
  {name:'落日航线',sky:['#463f88','#bf7db0','#ffac82','#ffea99'],glow:'#ffe093',cloud:['#ffeabc','#ffb496','#ac6a93'],sea:['#fdc795','#bc7696','#363868'],land:['#dc90a2','#a8688f','#5c4b79'],fill:0xffbbbc,sun:0xffca74,fog:0xffb68b},
  {name:'星夜环线',sky:['#050c1f','#0a1838','#112652','#193563'],glow:'#e4be73',cloud:['#355888','#1d3766','#0e1d40'],sea:['#122749','#09172e','#07111d'],land:['#0d1e3d','#09152c','#060f20'],fill:0x5c7eb8,sun:0xf2d9a2,fog:0x10203d}
];

function paintClassicSky(canvas,index){
  const c=canvas.getContext('2d'), p=panoramas[index];
  // 按画布实际 CSS 尺寸而非 innerWidth 计算，避免滚动页面出现滚动条后发生横向压缩插值变糊。
  const cssW=canvas.clientWidth||innerWidth,cssH=canvas.clientHeight||innerHeight;
  const ratio=computePixelRatio(cssW,cssH,{mode:'2d'});
  const w=canvas.width=Math.round(cssW*ratio),h=canvas.height=Math.round(cssH*ratio);
  const u=Math.min(w/1.45,h), horizon=h*(w<h?.5:.68);
  let seed=1927;
  const rand=()=>{seed=Math.imul(16807,seed)>>>0;return seed/4294967296};
  const gradient=(a,b,colors)=>{
    const g=c.createLinearGradient(0,a,0,b);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  };
  function ellipse(x,y,rx,ry,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
  }
  const sx=w*(w<h?.74:.81),sy=h*(w<h?.15:.21);
  c.fillStyle=gradient(0,horizon,p.sky);c.fillRect(0,0,w,horizon+2);
  const glow=c.createRadialGradient(sx,sy,4,sx,sy,u*.32);
  glow.addColorStop(0,p.glow);glow.addColorStop(.24,p.glow+'55');glow.addColorStop(1,p.glow+'00');
  ellipse(sx,sy,u*.32,u*.32,glow);ellipse(sx,sy,u*.044,u*.044,'#fffdea');
  // 积云先用多层相切的椭圆铺大轮廓，再分组加亮迎光边和阴影，保持类似手绘海报的色块。
  function cloud(x,y,r){
    const blobs=[];
    for(let i=0;i<22;i++){
      const k=i/21*2-1,m=Math.sqrt(1-k*k);
      const size=(.09+m*(.13+rand()*.22))*r;
      blobs.push([x+r*k*.93,y-r*m*(.095+rand()*.24),size]);
    }
    const paint=gradient(y-r*.62,y+r*.1,p.cloud);
    for(const [a,b,s] of blobs)ellipse(a,b,s*1.35,s,paint);
    for(const [a,b,s] of blobs)ellipse(a,b+s*.5,s*1.49,s*.73,gradient(b-s*.22,y+r*.36,[p.cloud[0]+'84',p.cloud[1],p.cloud[2]]));
    for(let j=0;j<24;j++){
      const k=rand()*2-1;
      ellipse(x+r*k*1.07,y-r*rand()*.15,r*(.04+rand()*.21),r*rand()*.025,p.cloud[0]+'99');
    }
  }
  c.globalAlpha=.35;
  for(let j=0;j<35;j++)ellipse(w*rand(),rand()*horizon,u*(rand()*.13+.02),u*(.0007+rand()*.0015),p.cloud[0]);
  c.globalAlpha=1;
  cloud(.035*w,horizon*.56,u*.235);cloud(.985*w,horizon*.53,u*.34);
  cloud(.6*w,horizon*.79,u*.3);cloud(.34*w,horizon*.92,u*.29);
  for(let i=0;i<10;i++)cloud(w*i/9,horizon*(.97+rand()*.14),u*(.095+rand()*.22));
  c.fillStyle=gradient(horizon,h,p.sea);c.fillRect(0,horizon,w,h-horizon);
  for(let j=0;j<1500;j++){
    const depth=rand(),x=rand()*w;
    c.fillStyle=Math.abs(x-sx)<u*(rand()*.24+.05)?p.glow+'ba':'#d5ffff47';
    c.fillRect(x,horizon+depth*(h-horizon),u*(.001+rand()*.032)*(.25+depth),1+depth*1.8);
  }
  // 逐层向前收窄的岬角刻意留出一条可见的水道，使桥墩、车厢与最远处山脊拉开距离。
  for(let i=0;i<3;i++){
    for(const side of [-1,1]){
      const length=side===1?.44-i*.115:.64-i*.12,y=horizon+i*u*.048;
      c.beginPath();c.moveTo(side===1?w:0,y);
      for(let j=0;j<=180;j++){
        const k=j/180,dx=length*w*k;
        const height=(.16+i*.035)*u*Math.pow(1-k,.63)*(.73+.15*Math.sin(k*16+i*3)+.07*Math.sin(k*33)+rand()*.045);
        c.lineTo(side===1?w-dx:dx,y-height);
      }
      c.closePath();c.fillStyle=p.land[i];c.fill();
    }
  }
  for(let i=0;i<16;i++)cloud(w*i/15,h+u*(.08+rand()*.22),u*(.18+rand()*.24));
}

// 静态油画与动态星光分层。动态层按 CSS 像素绘制，微光无需重复填满高分屏。
export function createSkyController(canvas,paintNight){
  const ctx=canvas.getContext('2d');
  const overlay=document.createElement('canvas'),light=overlay.getContext('2d');
  overlay.id='starlight';canvas.after(overlay);
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  let active=false,skyIndex=2,baked=null,pending=false,shown='',timer,raf,clock=0,last=0;

  function step(now){
    raf=requestAnimationFrame(step);
    // 油画笔触一个周期约半分钟，20 Hz 足够平滑，列车仍按屏幕刷新率运行。
    if(now-last<49)return;
    clock+=Math.min(.12,(now-last)/1000);last=now;
    renderStarryFrame(light,baked,clock);
  }
  function sync(){
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    if(!active)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const night=skyIndex===2;
    const ratio=night?starryPixelRatio(w,h):computePixelRatio(w,h,{mode:'2d'});
    const width=Math.round(w*ratio),height=Math.round(h*ratio);
    const key=[skyIndex,width,height].join('/');
    overlay.hidden=!night||reduce.matches||shown!==key;
    if(!night){
      if(shown!==key)paintClassicSky(canvas,skyIndex);
      shown=key;return;
    }
    if(baked?.layout.width!==width||baked.layout.height!==height){
      // 最多一个在途任务。完成后重新核对当前尺寸与时段，旧结果不能覆盖新选择。
      if(!pending){
        pending=true;
        paintNight(width,height).then(result=>{
          pending=false;
          baked?.baseCanvas.close?.();
          baked=result;
          sync();
        });
      }
      return;
    }
    if(shown!==key){
      canvas.width=width;canvas.height=height;
      ctx.drawImage(baked.baseCanvas,0,0);
      // 大屏上也不让动态层超过 120 万像素，底图保持原有清晰度。
      const scale=Math.min(1,Math.sqrt(1_200_000/(w*h)));
      overlay.width=Math.round(w*scale);overlay.height=Math.round(h*scale);
      light.setTransform(overlay.width/width,0,0,overlay.height/height,0,0);
      shown=key;
    }
    if(!reduce.matches){
      overlay.hidden=false;
      last=performance.now();
      raf=requestAnimationFrame(step);
    }
  }
  reduce.addEventListener?.('change',sync);
  return {
    setSky(index){skyIndex=index;sync()},
    // 连续缩放或手机地址栏收起时先复用旧图，尺寸稳定后再烘焙。
    resize(){clearTimeout(timer);timer=setTimeout(sync,120)},
    active(on){if(active!==on){active=on;sync()}}
  };
}
