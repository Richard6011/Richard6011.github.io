import { computePixelRatio } from '../world/resolution.js';

// 三组调色同时用于远景、车身环境光与雾。远景只在切换时段和窗口尺寸改变时重绘。
export const panoramas=[
  {name:'晴空海岸',sky:['#1065b5','#33ade6','#a1efff','#fff7ce'],glow:'#fff2ac',cloud:['#fffef2','#cef3ff','#89c8ee'],sea:['#69dbeb','#168ac0','#0e5c98'],land:['#8bc8da','#50a7c5','#27799d'],fill:0xd6ecff,sun:0xfff1d9,fog:0xb7e4f6},
  {name:'落日航线',sky:['#463f88','#bf7db0','#ffac82','#ffea99'],glow:'#ffe093',cloud:['#ffeabc','#ffb496','#ac6a93'],sea:['#fdc795','#bc7696','#363868'],land:['#dc90a2','#a8688f','#5c4b79'],fill:0xffbbbc,sun:0xffca74,fog:0xffb68b},
  {name:'星夜环线',sky:['#040e2f','#142a66','#265097','#59b6c4'],glow:'#c6fbff',cloud:['#7fa2de','#446da5','#1a3367'],sea:['#347595','#164376','#061936'],land:['#306795','#204375','#0f2654'],fill:0x789bde,sun:0x98bafa,fog:0x26467a}
];

export function paintSky(canvas,index){
  const c=canvas.getContext('2d'), p=panoramas[index];
  // 按画布实际 CSS 尺寸而非 innerWidth 计算，避免滚动页面出现滚动条后发生横向压缩插值变糊。
  // 背景天幕仅在切换时段和缩放时重绘，属于静态 2D 画布，移动端也可以保持 2× 锐利且不拖慢帧率。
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
  if(index===2){
    for(let i=0;i<440;i++){
      const a=rand(),x=rand()*w,y=rand()*horizon*.9;
      ellipse(x,y,a*1.65,a*1.65,'#ffffffc9');
      if(i%27===0){c.fillStyle='#ffffff88';c.fillRect(x-5,y,10,1);c.fillRect(x,y-5,1,10)}
    }
  }
  const glow=c.createRadialGradient(sx,sy,4,sx,sy,u*.32);
  glow.addColorStop(0,p.glow);glow.addColorStop(.24,p.glow+'55');glow.addColorStop(1,p.glow+'00');
  ellipse(sx,sy,u*.32,u*.32,glow);ellipse(sx,sy,u*.044,u*.044,index===2?'#c7f7ff':'#fffdea');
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
