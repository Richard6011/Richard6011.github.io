import { computePixelRatio } from '../world/resolution.js';
import { bakeStarryScene, renderStarryFrame, starryPixelRatio } from './starry.js';

// 三组调色同时用于远景、车身环境光与雾。
// 星夜环线（索引 2）改用深群青、午夜蓝与克制暖琥珀星光，避免高饱和亮青带来的廉价荧光感。
export const panoramas=[
  {name:'晴空海岸',sky:['#1065b5','#33ade6','#a1efff','#fff7ce'],glow:'#fff2ac',cloud:['#fffef2','#cef3ff','#89c8ee'],sea:['#69dbeb','#168ac0','#0e5c98'],land:['#8bc8da','#50a7c5','#27799d'],fill:0xd6ecff,sun:0xfff1d9,fog:0xb7e4f6},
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

export function paintSky(canvas,index){
  if(index===2){
    const cssW=canvas.clientWidth||innerWidth,cssH=canvas.clientHeight||innerHeight;
    const ratio=starryPixelRatio(cssW,cssH);
    const w=canvas.width=Math.round(cssW*ratio),h=canvas.height=Math.round(cssH*ratio);
    const baked=bakeStarryScene(w,h);
    renderStarryFrame(canvas.getContext('2d'),baked,0);
    return baked;
  }
  paintClassicSky(canvas,index);
  return null;
}

// 首屏天幕控制器：
// 星夜模式采用“离屏油画底图 + 轻量呼吸笔触”双层结构，并限制到 ~26 fps，
// 在离开首屏、打开面板、切后台或用户开启减少动态效果时自动停帧，保证滚动与首屏零负担。
export function createSkyController(canvas){
  const ctx=canvas.getContext('2d');
  const reduce=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion:reduce)'):{matches:false};
  const FRAME_INTERVAL_MS=38; // ~26 fps：足够呈现极缓慢的油画呼吸流动，同时减少 2D 重绘开销

  let skyIndex=2;
  let active=true;
  let raf=0;
  let clock=0;
  let lastTick=0;
  let baked=null;
  let bakedW=0,bakedH=0;

  function stop(){
    if(raf){cancelAnimationFrame(raf);raf=0}
  }

  function ensureStarryBaked(force=false){
    const cssW=canvas.clientWidth||innerWidth,cssH=canvas.clientHeight||innerHeight;
    const ratio=starryPixelRatio(cssW,cssH);
    const w=Math.max(1,Math.round(cssW*ratio)),h=Math.max(1,Math.round(cssH*ratio));
    if(!force&&baked&&w===bakedW&&h===bakedH)return;
    canvas.width=bakedW=w;
    canvas.height=bakedH=h;
    baked=bakeStarryScene(w,h);
    renderStarryFrame(ctx,baked,clock);
  }

  function step(now){
    raf=0;
    if(!active||skyIndex!==2||reduce.matches||!baked)return;
    raf=requestAnimationFrame(step);
    const deltaMs=now-lastTick;
    if(deltaMs<FRAME_INTERVAL_MS)return;
    // 限幅单帧时间差，避免标签页切换回来时笔触瞬间跳变
    const dt=Math.min(0.12,Math.max(0,deltaMs/1000));
    lastTick=now;
    clock+=dt;
    renderStarryFrame(ctx,baked,clock);
  }

  function syncLoop(){
    stop();
    if(active&&skyIndex===2&&!reduce.matches){
      ensureStarryBaked(false);
      lastTick=performance.now();
      raf=requestAnimationFrame(step);
    }
  }

  if(typeof reduce.addEventListener==='function'){
    reduce.addEventListener('change',()=>syncLoop());
  }

  return {
    setSky(index,force=false){
      skyIndex=index;
      if(index===2){
        ensureStarryBaked(force);
        syncLoop();
      }else{
        stop();
        baked=null;bakedW=0;bakedH=0;
        paintClassicSky(canvas,index);
      }
    },
    resize(){
      if(skyIndex===2){
        ensureStarryBaked(false);
        syncLoop();
      }else{
        paintClassicSky(canvas,skyIndex);
      }
    },
    active(on){
      if(active===on)return;
      active=on;
      if(on&&skyIndex===2)ensureStarryBaked(false);
      syncLoop();
    }
  };
}
