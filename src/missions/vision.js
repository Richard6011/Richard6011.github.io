import {matchBuilding,signs,fires} from '../logic.js';
import {setText} from './stage.js';

const mint='#52ffcc',gold='#ffb535';
const clamp=x=>Math.max(0,Math.min(1,x));
const labels=['原始帧','缩放补边','检测框','读楼牌','火点归属'];
const notes=[
  '第 169 帧 · 1280 × 1024，两栋楼同时入镜。',
  '等比缩至 640 × 512，上下各补 64 px，保持楼牌比例。',
  '用人工框模拟 YOLO11n 的 Name 和 Fire 输出，坐标映射回原图。',
  '裁出两块楼牌，展示预置的 OCR 文本。比较它们与取景中心的距离。',
  '按牌高估算楼面，只接收落在楼面内且归属明确的火点。'
];
// 不把原图传到远端。画布只绘制实拍图与教学标注，兼容 file:// 下禁止读取图片像素的浏览器。
export function vision(canvas,root,redraw){
  const ctx=canvas.getContext('2d'),photo=new Image();
  photo.src='./assets/aic.jpg';
  canvas.width=800;canvas.height=480;
  const buffer=document.createElement('canvas');buffer.width=buffer.height=640;
  photo.onload=()=>{
    const b=buffer.getContext('2d');
    b.fillStyle='#727272';b.fillRect(0,0,640,640);b.drawImage(photo,0,64,640,512);
    dirty=true;
  };
  const pick=sel=>root.querySelector(sel);
  const row=pick('.stages'),status=pick('.vision-note'),result=pick('.vision-result');
  row.innerHTML=labels.map((label,i)=>`<button data-layer="${i}">${label}</button>`).join('');
  let t=0,playing=true,anchor=.32,dirty=true;
  function slider(x){
    anchor=x;
    pick('[data-input="center"]').value=Math.round(x*100);
    setText(pick('[data-value="center"]'),Math.round(x*100)+' %');
    dirty=true;redraw();
  }
  function seek(time,auto=false){
    t=time;playing=auto;dirty=true;
    pick('.replay').textContent=auto?'暂停分解':time>=5?'重新分解':'继续分解';
  }
  row.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>seek(i===4?5:i+.99));
  pick('.replay').onclick=()=>seek(t>=5?0:t,!playing);
  pick('[data-input="center"]').oninput=e=>{slider(+e.target.value/100);seek(5)};
  canvas.onpointerdown=e=>{
    const rect=canvas.getBoundingClientRect();
    const percent=((e.clientX-rect.left)*800/rect.width-10)/560;
    if(percent>=.15&&percent<=.85){slider(percent);seek(5)}
  };
  function text(str,x,y,color,size=17){
    ctx.fillStyle=color;ctx.font='bold '+size+'px "Microsoft YaHei",Arial';ctx.fillText(str,x,y);
  }
  // 扫描、裁切、几何归属分开推进。手动选任一层时停在该层最后一帧，保证能读完。
  function draw(dt){
    if(playing){
      t=Math.min(5,t+dt/1.65);
      if(t===5)seek(5);
    }else if(!dirty)return;
    if(!photo.naturalWidth)return;
    dirty=false;
    const layer=Math.min(4,Math.floor(t)),progress=t-layer;
    const {index,hits}=matchBuilding(anchor);
    const total=hits.filter(Boolean).length;
    setText(status,notes[layer]);
    setText(result,layer<4?labels[layer]+'   /   0'+(layer+1):index<0?'主楼不明确，暂缓播报':signs[index].name+' · '+total+' 个火点');
    Array.from(row.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===layer)));
    ctx.fillStyle='#07151e';ctx.fillRect(0,0,800,480);
    const k=560/1280;
    ctx.save();ctx.translate(10,16);ctx.scale(k,k);
    if(layer===1){
      const shrink=.2*clamp(progress*3);
      const edge=1280*(1-shrink),left=(1280-edge)/2;
      ctx.drawImage(buffer,left,(1024-edge)/2,edge,edge);
    }else ctx.drawImage(photo,0,0,1280,1024);
    if(layer>=2){
      ctx.fillStyle='#00111e6e';ctx.fillRect(0,0,1280,1024);
      const box=(bounds,color,active,label)=>{
        const [x,y,r,b]=bounds;
        if(active)ctx.drawImage(photo,x,y,r-x,b-y,x,y,r-x,b-y);
        ctx.strokeStyle=color;ctx.lineWidth=active?6:3;ctx.setLineDash(active?[]:[10,9]);
        ctx.strokeRect(x-3,y-3,r-x+6,b-y+6);ctx.setLineDash([]);
        if(label){ctx.fillStyle=color;ctx.fillRect(x-3,y-45,label.length*19+12,40);text(label,x+2,y-14,'#062531',32)}
      };
      const limit=layer===2?progress*1250:Infinity;
      signs.forEach(({box:b},i)=>{if(b[1]<limit)box(b,mint,true,layer>=3?'#0'+(i+1):'Name')});
      fires.forEach((b,i)=>{
        if(b[1]>limit)return;
        const active=layer<4||hits[i];
        if(layer===4&&hits[i]){
          const [x,y,r,d]=signs[index].box,cx=(x+r)/2,cy=d;
          const p=clamp(progress*2.6-i*.15);
          ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+((b[0]+b[2])/2-cx)*p,cy+((b[1]+b[3])/2-cy)*p);
          ctx.lineWidth=3;ctx.strokeStyle=gold;ctx.stroke();
        }
        box(b,active?gold:'#bac7d4',active,layer===2?'Fire':'');
      });
      if(layer>=3){
        ctx.fillStyle='#ffffffce';ctx.fillRect(anchor*1280-2,0,5,1024);
        if(index>=0&&layer===4){
          const [l,a,r,b]=signs[index].box,mid=(l+r)/2,span=Math.max(.58*(r-l),3*(b-a));
          ctx.fillStyle='#33ffd630';ctx.strokeStyle=mint;
          ctx.fillRect(mid-span,b,span*2,10*(b-a));ctx.strokeRect(mid-span,b,span*2,10*(b-a));
        }
      }
    }
    ctx.restore();
    if(layer<4){
      const y=16+448*progress;
      const band=ctx.createLinearGradient(0,y-70,0,y);
      band.addColorStop(0,'#1afacc00');band.addColorStop(1,'#1afacc50');
      ctx.fillStyle=band;ctx.fillRect(10,y-70,560,70);
      ctx.shadowBlur=14;ctx.shadowColor=mint;ctx.fillStyle=mint;ctx.fillRect(10,y,560,3);ctx.shadowBlur=0;
    }
    text(['RGB','INPUT','BOXES','NAME','OUTPUT'][layer],596,49,mint,21);
    text(layer===1?'640 × 640':'1280 × 1024',596,80,'#afc6df',21);
    if(layer<3){
      for(let j=0;j<3;j++){
        const y=111+j*112;
        ctx.drawImage(photo,0,0,1280,1024,596,y,170,96);
        // 正片叠底只保留一个颜色通道；不读回受 file:// 同源约束的实拍像素。
        ctx.globalCompositeOperation='multiply';
        ctx.fillStyle=['#ff0000','#00ff00','#0000ff'][j];ctx.fillRect(596,y,170,96);
        ctx.globalCompositeOperation='source-over';
        text(['R','G','B'][j],604,y+26,'white',21);
      }
    }else{
      signs.forEach(({box:[x,y,r,b],name},i)=>{
        const top=127+i*138;
        ctx.globalAlpha=layer===3?clamp(progress*3-i):1;
        ctx.drawImage(photo,x,y,r-x,b-y,596,top,173,59);
        text(name,596,top+91,i===index?mint:'#b8c5d1',23);
      });
      ctx.globalAlpha=1;
      if(layer===4)text(index<0?'待复核':'FIRE   ×   '+total,596,435,gold,26);
    }
  }
  slider(.32);seek(0,true);
  return {draw,start(x){slider(x);seek(0,true)},get center(){return anchor}};
}
