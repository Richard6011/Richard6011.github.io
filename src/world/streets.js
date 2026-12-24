import * as T from 'three';
import {Shapes,random} from './shapes.js';
import {decal} from '../missions/stage.js';
import {locations} from '../data.js';
import {gardens} from './physics.js';
import {wheel,airship} from './fair.js';

const ink=0x19435a,ivory=0xffefc5,brass=0xc78d47,coral=0xe75a37,leaf=0x538849;
const palette=[0xe76137,0x167a71,0xd58316,0xa74754,0x25848a,0x4859ae];
const letters=['AIC','ROBOCUP','TI  /  H','AWARDS','LEVI','WS63'];

// 站口向内朝着广场。站名是网格上的纹理，随距离产生真实透视，和可点击的 HUD 分开。
function gate(s,p,i){
  const tint=palette[i];
  for(const k of [-1,1]){
    const x=3.41*k;
    s.tube(ink,x,2.87,0,.172,5.74);
    s.tube(ivory,x,.62,0,.26,1.21);
    s.tube(brass,x,1.27,0,.32,.18);
    s.tube(tint,x,4.67,0,.251,.98);
    s.cone(ink,x,5.77,0,.514,.8);
    s.orb(0xffeb88,x,6.24,0,.164,.164,.164,true);
    s.beam(ink,[x,3.65,0],[k*1.94,5.21,0],.084);
    s.beam(brass,[x,4.16,0],[k*2.57,5.19,0],.062);
    s.box(ink,x,2.96,0,.9,1.217,.362);
    decal(s.node,'0'+(i+1),{width:1.35,height:.71,x,y:2.996,z:.19,color:'#ffea9a',size:110});
    for(let j=0;j<5;j++)s.orb(0xffef9f,k*(2.2+.207*j),4.92,.02,.081,.081,.081,true);
  }
  s.box(ink,0,5.156,0,7.63,.374,.469);
  s.box(ivory,0,5.35,0,7.73,.094,.58);
  s.box(tint,0,5.49,0,7.523,.269,.649);
  s.box(ink,0,5.196,0,4.27,1.352,.601);
  for(const h of [4.54,5.864])s.box(brass,0,h,0,4.36,.086,.656);
  for(const k of [-1,1]){
    decal(s.node,p.site,{width:3.91,height:.83,y:5.364,z:.325*k,yaw:k>0?0:Math.PI,size:91});
    decal(s.node,letters[i],{width:1.862,height:.332,y:4.842,z:.328*k,yaw:k>0?0:Math.PI,color:'#ffcf66'});
  }
}

function pine(s,x,z,h){
  s.tube(0x6d4235,x,h*.22,z,h*.062,h*.46);
  for(let j=0;j<4;j++)s.cone([0x174956,0x1c6656,0x33815c,0x62a16a][j],x,h*(.399+j*.181),z,h*(.274-.036*j),h*.46);
}
// 不可进入的摊位与高树放在碰撞边界以外，保留靠近和绕过展品的空间。
function booth(s,x,z,tint,i){
  s.box(ink,x,1,z,2.471,2.1,1.816);
  s.box(ivory,x,2.118,z,2.51,.293,1.96);
  s.box(0x317384,x,1.49,z+.919,2.021,.96,.028);
  s.box(brass,x,.955,z+1.094,2.61,.109,.586);
  for(const k of [-1,1])s.box(0xae6942,x+k*1.06,1.623,z+.948,.096,1.456,.071);
  for(let j=-3;j<=3;j++){
    const u=x+j*.387,c=j%2?tint:ivory;
    s.box(c,u,2.353,z+.816,.39,.111,1.636,[.267,0,0]);
    s.box(c,u,2.009,z+1.578,.39,.29,.087);
    s.box(j%3?0xffdb84:0x54d9ca,u,.621,z+.91,.16,.158,.061,null,true);
  }
  for(let j=0;j<5;j++){
    const dx=x-.91+j*.442;
    s.tube(j%2?tint:ivory,dx,1.133,z+1.14,.111,.244);
    s.tube(ink,dx,1.255,z+1.14,.115,.033);
  }
  decal(s.node,i%2?'COFFEE':'TICKETS',{x,y:1.644,z:.946+z,width:1.63,height:.379,color:'#fff2bf'});
}
function market(scene,p,i,rand){
  const s=new Shapes(scene);
  s.node.position.set(p.x,0,p.z);s.node.rotation.y=-p.angle;
  const tint=palette[i];
  booth(s,i%2?8.79:-8.79,-4.412,tint,i);
  for(const k of [-1,1]){
    for(let j=0;j<6;j++){
      const x=(.773+.103*j)*k;
      pine(s,10.51*Math.sin(x),-10.51*Math.cos(x),2.61+rand()*3.161);
    }
    // 岛边花带、检修箱和长椅补足环廊的近景细节。
    for(let j=-3;j<=4;j++){
      const z=j*1.18;
      s.box(0x31766b,k*9.83,.304,z,1.378,.602,1.179);
      s.rock(leaf,k*9.83,.77,z,.672,.45,.674);
      for(let m=0;m<4;m++)s.rock(m%2?tint:ivory,k*9.83+rand()-.5,1.123+rand()*.142,z+rand()-.5,.137,.132,.156);
    }
    for(const j of [-1,1])s.box(ink,k*9.257,.326,.96*j,.491,.652,.098);
    for(let n=0;n<3;n++)s.box(0xb96a3e,k*(9.24+n*.189),.613,0,.165,.095,2.56);
    s.box(0xdd8954,k*9.761,1.058,0,.1,.618,2.54);
    // 轨道边缘交错的黄色警示砖。
    for(let j=-9;j<=9;j++)s.box(j%2?tint:ivory,k*7.31,.009,j*.453,.18,.024,.387);
  }
  for(let n=-3;n<=3;n++){
    const x=n*.235;
    s.box(tint,x,.029,4.18,.116,.024,.368,[0,-.66*Math.sign(n),0]);
  }
  s.finish(true);
  const portal=new Shapes(scene);
  portal.node.position.set(p.x*30.1/46,0,p.z*30.1/46);
  portal.node.rotation.y=-p.angle;gate(portal,p,i);portal.finish(true);
}

function skyline(scene,rand){
  const towers=new Shapes(scene);
  const facades=[0x487b94,0x5788a2,0x3f6d88,0x648da3];
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30,dist=88+rand()*20,x=dist*Math.sin(a),z=dist*Math.cos(a);
    const tall=i%5===0?14:i%3===0?6:0;
    const h=6+tall+rand()*15+6*Math.cos(a*6),w=4.0+rand()*4.8,depth=4.8+rand()*2.2;
    const bodyCol=facades[i%facades.length];
    const block=(c,y,width,height,dep,offset=0,lit=false)=>{
      towers.box(c,x+Math.sin(a)*offset,y,z+Math.cos(a)*offset,width,height,dep,[0,a,0],lit);
    };
    block(bodyCol,h/2-5,w,h+10,depth);
    block(0xe7c699,h+.264,w+.42,.52,depth+.55);
    // 错落建筑收顶：阶梯退台、尖顶塔楼与普通设备间交替，打破整齐方盒单调感
    if(i%4===0){
      block(0x3a647e,h+2.2,w*.68,3.6,depth*.68);
      block(0xffd785,h+4.05,w*.7,.18,depth*.7,0,true);
      towers.cone(ink,x,h+6.4,z,w*.26,4.5);
      towers.orb(0xff5e4d,x,h+8.9,z,.28,.28,.28,true);
    }else if(i%4===2){
      block(ink,h+1.3,w*.72,2.1,depth*.65);
      block(0x88e9f2,h+2.42,w*.74,.16,depth*.68,0,true);
      towers.tube(ink,x,h+4.4,z,.11,4.2);
      towers.orb(0xff6b52,x,h+6.6,z,.24,.24,.24,true);
    }else{
      block(ink,h+1,w*.61,1.045,depth*.56);
      if(i%3===0){
        towers.tube(ink,x,h+2.974,z,.113,4.3);
        towers.orb(0xff725c,x,h+5.2,z,.2,.2,.2,true);
      }
    }
    const front=-(depth*.5+.02);
    for(let j=1;j<h-1;j+=1.95){
      block(0x234c6e,j,w*.87,1.18,.13,front);
      if(rand()<.64)block(i%3===0?0x93ebff:i%2?0xffe29a:0xffc873,j,w*(.45+rand()*.34),.39,.11,front-.08,true);
    }
  }
  towers.finish();
}

function paving(scene){
  // 广场主地砖升级为深靛蓝石板+烫金星轨罗盘刻度，大幅提高暖光灯池与花树色彩对比度。
  const c=document.createElement('canvas');c.width=c.height=1024;
  const rc=document.createElement('canvas');rc.width=rc.height=1024;
  const ctx=c.getContext('2d'),rctx=rc.getContext('2d'),rand=random(246);
  const cx=512,cy=512;
  ctx.fillStyle='#13283a';ctx.fillRect(0,0,1024,1024);
  rctx.fillStyle='#f0f0f0';rctx.fillRect(0,0,1024,1024);
  const g=ctx.createRadialGradient(cx,cy,60,cx,cy,512);
  g.addColorStop(0,'#21425b');g.addColorStop(.62,'#19354a');g.addColorStop(1,'#13293b');
  ctx.fillStyle=g;ctx.fillRect(0,0,1024,1024);
  // 同心石板分块与细微色差
  for(let ring=1;ring<=8;ring++){
    const r0=(ring-1)*64, r1=ring*64, segs=ring*6;
    for(let s=0;s<segs;s++){
      const a0=s*Math.PI*2/segs, a1=(s+1)*Math.PI*2/segs;
      ctx.beginPath();ctx.arc(cx,cy,r1,a0,a1);ctx.arc(cx,cy,r0,a1,a0,true);ctx.closePath();
      ctx.fillStyle=['#18354b','#1c3b53','#163146','#20415a'][Math.floor(rand()*4)];
      ctx.fill();
      ctx.strokeStyle='rgba(8,20,32,.46)';ctx.lineWidth=1.8;ctx.stroke();
      const rough=168+Math.floor(rand()*46);
      rctx.beginPath();rctx.arc(cx,cy,r1,a0,a1);rctx.arc(cx,cy,r0,a1,a0,true);rctx.closePath();
      rctx.fillStyle=`rgb(${rough},${rough},${rough})`;rctx.fill();
    }
  }
  // 烫金星盘同心圈与十二芒放射星线
  ctx.strokeStyle='#d6a256';
  for(const [rad,lw,alpha] of [[498,5,.78],[436,2.5,.5],[322,3.5,.72],[224,2.5,.55],[138,3,.68]]){
    ctx.globalAlpha=alpha;ctx.lineWidth=lw;
    ctx.beginPath();ctx.arc(cx,cy,rad,0,Math.PI*2);ctx.stroke();
  }
  ctx.globalAlpha=.46;ctx.lineWidth=2.2;
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12, inner=i%2===0?138:322;
    ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*inner,cy+Math.sin(a)*inner);
    ctx.lineTo(cx+Math.cos(a)*498,cy+Math.sin(a)*498);ctx.stroke();
  }
  // 十二角黄金星芒中心纹
  ctx.globalAlpha=.56;ctx.lineWidth=2.6;
  ctx.beginPath();
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12, rad=i%2?182:322;
    ctx[i?'lineTo':'moveTo'](cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);
  }
  ctx.closePath();ctx.stroke();
  ctx.globalAlpha=1;
  // 细腻石材颗粒与零星飘落花瓣
  for(let i=0;i<4200;i++){
    ctx.fillStyle=i%2?'rgba(255,236,196,.05)':'rgba(6,14,24,.10)';
    ctx.fillRect(rand()*1024,rand()*1024,1.6,1.6);
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  const roughMap=new T.CanvasTexture(rc);roughMap.anisotropy=4;
  const disk=new T.Mesh(new T.CircleGeometry(20.4,144),
    new T.MeshStandardMaterial({map,roughnessMap:roughMap,roughness:.84,metalness:.14}));
  disk.rotation.x=-Math.PI/2;disk.position.y=.004;disk.receiveShadow=true;scene.add(disk);
}

export function streets(scene,updates,lamps){
  const rand=random(2609);
  paving(scene);skyline(scene,rand);
  locations.forEach((p,i)=>market(scene,p,i,rand));
  // 一圈小花和有层次的叶片收住树冠边缘；环廊外侧的飞轮和飞艇给远处提供方向参照。
  const s=new Shapes(scene);
  for(const [i,{x,z}] of gardens.entries()){
    for(let j=0;j<110;j++){
      const a=rand()*2*Math.PI,d=Math.sqrt(rand())*3.14;
      const h=4.9+rand()*1.37+(3.14-d)*.53;
      s.rock(i%2?[0xef766d,0xf9a486,0xf87152][j%3]:[0xf2a932,0xffd052,0xb2bd37][j%3],
        x+d*Math.sin(a),h,z+d*Math.cos(a),.33+rand()*.4,.351,.538,[rand(),a,rand()]);
    }
  }
  s.finish();
  const ferrisWheel=wheel(scene,updates,lamps);airship(scene,updates);
  return ferrisWheel;
}
