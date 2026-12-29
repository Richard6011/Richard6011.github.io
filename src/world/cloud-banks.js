import * as T from 'three';
import {random} from './shapes.js';

// 将积云画成一圈可平铺的明暗蒙版，切换时段只换光色。横向一圈 2π，纵向覆盖地平线上方 π/4。
// 先排大轮廓，再补碎云和薄边，避免噪声阈值形成满天同样大小的斑块。
export function cloudBanks(width){
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=width/8;
  const ctx=canvas.getContext('2d'),rand=random(517);
  const turn=Math.PI*2,scale=width/turn;
  ctx.setTransform(scale,0,0,-scale,width/2,width/8);
  function puff(x,y,rx,ry,light,opacity){
    const gradient=ctx.createLinearGradient(x,y-ry,x,y+ry);
    const gray=n=>'rgb('+[n,n,n].join(',')+')';
    gradient.addColorStop(0,gray(24));
    gradient.addColorStop(.47,gray(light*.55));
    gradient.addColorStop(.9,gray(light));
    gradient.addColorStop(1,gray(Math.min(255,light+38)));
    ctx.fillStyle=gradient;ctx.globalAlpha=opacity;
    // 跨过南侧接缝时复用同一笔，不能重新取随机数。
    ctx.beginPath();
    for(const offset of [0,turn,-turn]){
      if(Math.abs(x+offset)>Math.PI+rx)continue;
      ctx.moveTo(x+offset+rx,y);
      ctx.ellipse(x+offset,y,rx,ry,0,0,turn);
    }
    ctx.fill();
  }
  function bank(x,base,span,height){
    // 从后排高耸的塔状积云到前排扁平云底。前排压暗，让背光时顶部仍然有一圈日光。
    for(let row=0;row<3;row++){
      for(let i=0;i<18;i++){
        const t=(i+rand())/9-1;
        const peak=Math.sqrt(1-t*t)*(.75+rand()*.3);
        const r=span*(.07+.19*rand())*(.45+peak*.55);
        const h=height*peak*(1-row*.32);
        const px=x+span*t,py=base+h*.55;
        const ry=h*(.25+rand()*.28);
        const light=229-row*52+rand()*24;
        puff(px,py,r,ry,light,.98);
        for(let j=0;j<5;j++){
          const a=rand()*Math.PI,size=.15+.36*rand();
          puff(px+Math.cos(a)*r*.84,py+Math.sin(a)*ry*.78,r*size,ry*size,light,.82);
        }
      }
    }
    for(let i=0;i<28;i++){
      puff(x+(rand()-.5)*span*2.5,base+height*rand()*.18,
        span*(.06+rand()*.52),height*(.005+rand()*.035),60+rand()*130,.38+rand()*.45);
    }
  }
  // 正北留出太阳和飞艇之间的负空间，两侧云峰高低错开。
  for(const spec of [[-.93,.17,.61,.38],[.91,.12,.57,.38],[1.68,.2,.43,.19],
    [2.45,.11,.58,.46],[-2.85,.2,.44,.24],[-1.94,.12,.53,.33],
    [-.47,.31,.21,.065],[.57,.22,.24,.065]])bank(...spec);
  for(let i=0;i<17;i++)bank(i*turn/17-Math.PI,.025+rand()*.06,.28,.06+rand()*.13);

  const texture=new T.CanvasTexture(canvas);
  texture.wrapS=T.RepeatWrapping;
  // 经度在 ±π 跳变，隐式 mip 选择会在接缝处取到整幅图的平均值。
  texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;
  return texture;
}

// 双通道分别扰动云边的经、纬度。利用双线性过滤做平滑插值，避免在每个像素重复生成大量随机数。
export function windTexture(){
  const size=128,rand=random(7123);
  const data=Uint8Array.from({length:size*size*2},()=>rand()*256);
  const texture=new T.DataTexture(data,size,size,T.RGFormat);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.magFilter=texture.minFilter=T.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}
