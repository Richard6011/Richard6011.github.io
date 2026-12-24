import * as T from 'three';
import {gallery} from '../data.js';
import {Shapes,glow,random} from './shapes.js';
import {hall,prints,tripod} from './gallery-layout.js';
import {decal} from '../missions/stage.js';
import {isCoarsePointer,textureAnisotropy} from './resolution.js';
import bay from './prints/bay.webp';
import bridge from './prints/bridge.webp';
import maple from './prints/maple.webp';
import cat from './prints/cat.webp';
import pier from './prints/pier.webp';
import glitter from './prints/glitter.webp';
import robocup from './prints/robocup.webp';
import team from './prints/team.webp';
import final from './prints/final.webp';

const photos={bay,bridge,maple,cat,pier,glitter,robocup,team,final};
const navy=0x192f42,teal=0x246563,brass=0xc58d4a,cream=0xffe6b9,lamp=0xffebae;
const {half,front,back,radius,door}=hall;
const lens=[Math.PI/2,0,0],sides=[-1,1];

// 弧形采光顶由同一条椭圆截面生成。每片玻璃之间有纵梁，金属拱肋从檐口一直跨到屋脊。
function canopy(s){
  const point=i=>[Math.cos(i*Math.PI/20)*7.51,4.52+Math.sin(i*Math.PI/20)*1.83];
  for(let i=0;i<20;i++){
    const [x,y]=point(i),[u,v]=point(i+1);
    const angle=Math.atan2(v-y,u-x);
    s.box(i%2?0x408d91:0x4e9da0,(x+u)/2,(y+v)/2,-2,Math.hypot(x-u,y-v)+.03,.085,8.64,[0,0,angle]);
    s.box(teal,x,y,-2,.086,.12,8.61);
    for(const z of [-6.32,-4.18,-2.03,.12,2.33])s.beam(z===2.33?brass:navy,[x,y,z],[u,v,z],.082);
    if(i%2===0)s.orb(lamp,x,y,2.42,.072,.072,.072,true);
  }
  // 山墙放射状窗棂和圆形镜头徽记。前檐预留招牌的净空。
  for(const z of [-6.23,2.25]){
    for(let j=-14;j<=14;j++){
      const x=j*.5,h=1.8*Math.sqrt(1-(x/7.5)**2);
      s.box(0x387e81,x,4.51+h/2,z,.52,h+.1,.13);
      if(j%2===0)s.box(brass,x,4.51+h/2,z,.052,h,.18);
    }
  }
  for(const [y,w,h,d,color] of [[4.13,15.2,.3,8.6,navy],[4.32,15.5,.13,8.8,cream],[4.46,15.75,.18,8.94,teal]]){
    s.box(color,0,y,-2,w,h,d);
  }
  for(let i=-6;i<=6;i++){
    s.box(brass,i,3.98,-2,.086,.12,8.46);
    for(const z of [-4.78,.31])if(i%2===0){
      s.tube(navy,i,3.81,z,.162,.29);
      s.tube(lamp,i,3.66,z,.148,.045,null,true);
    }
  }
  // 灯箱分层，底板、金边、发光字错开，防止从远处看出现闪面。
  s.box(brass,0,4.46,2.53,6.07,1.3,.26);
  s.box(navy,0,4.46,2.68,5.93,1.17,.08);
  decal(s.node,'云 海 摄 影 馆',{y:4.63,z:2.731,width:3.74,height:.83,color:'#ffedbd',size:81});
  decal(s.node,'L E V I    /    P H O T O   G A L L E R Y',{y:4.14,z:2.731,width:3.46,height:.41,color:'#ffcd86',size:41});
  for(const k of sides){
    s.box(brass,k*2.34,4.45,2.75,.32,.32,.04,[0,0,Math.PI/4]);
    s.orb(lamp,k*2.34,4.45,2.79,.102,.102,.05,true);
  }
  for(const [r,z,c] of [[.57,2.45,brass],[.48,2.52,navy],[.35,2.59,teal],[.26,2.66,navy]]){
    s.tube(c,0,5.67,z,r,.12,lens);
  }
  s.ring(lamp,0,5.67,2.735,.35,[0,0,0]);
  s.orb(0xbffff3,-.11,5.79,2.74,.069,.069,.03,true);
}

function exhibition(s,texture){
  const group=s.node,loader=new T.TextureLoader();
  // 小射灯的暖光沿墙面衰减，放在相纸后方，保留展品原色，也不增加九盏实时光源。
  const wash=new T.MeshBasicMaterial({map:texture,color:0xffcf76,transparent:true,
    depthWrite:false,opacity:.66,blending:T.AdditiveBlending});
  const panel=new T.PlaneGeometry(3.85,3.86);
  for(const {id,title,x,y,z,yaw,width,height} of prints){
    // 以照片中心为原点沿墙面法线偏移。衬纸、胡桃木框、黄铜压条和铭牌共用画幅。
    const sin=Math.sin(yaw),cos=Math.cos(yaw);
    const spot=new T.Mesh(panel,wash);
    spot.position.set(x-.078*sin,3.54,z-.078*cos);
    spot.rotation.y=yaw;group.add(spot);
    const layer=(color,w,h,d,offset)=>s.box(color,x+offset*sin,y,z+offset*cos,w,h,d,[0,yaw,0]);
    layer(0x6f3823,width+.44,height+.44,.12,-.087);
    layer(brass,width+.35,height+.35,.04,-.039);
    layer(cream,width+.31,height+.31,.025,-.018);
    // 桌面端在线优先加载 1280px 高清原图；移动端或 file:// 离线打开使用内嵌底片以节省显存带宽并保帧率（点开灯箱仍看高清原图）。
    const useHd=!isCoarsePointer()&&typeof location!=='undefined'&&/^https?:$/.test(location.protocol);
    const anisotropy=textureAnisotropy();
    const mat=new T.MeshBasicMaterial();
    const map=loader.load(useHd?'./assets/gallery/'+id+'.webp':photos[id],undefined,undefined,()=>{
      if(!useHd)return;
      const fallback=loader.load(photos[id]);
      fallback.colorSpace=T.SRGBColorSpace;fallback.anisotropy=anisotropy;
      mat.map=fallback;mat.needsUpdate=true;
    });
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=anisotropy;
    mat.map=map;
    // 展品本身不被天空光染色，夜景和室内都能看清原片。
    const picture=new T.Mesh(new T.PlaneGeometry(width,height),mat);
    picture.position.set(x,y,z);picture.rotation.y=yaw;group.add(picture);
    decal(group,title,{width:1.55,height:.29,x,y:y-height/2-.46,z,yaw,bg:'#183246',color:'#ffe6af',size:61});
    s.box(brass,x+.14*sin,3.8,z+.14*cos,1.1,.087,.24,[0,yaw,0]);
    s.box(lamp,x+.14*sin,3.747,z+.14*cos,1.03,.031,.2,[0,yaw,0],true);
  }
}

// 入口的老式相机有独立的镜筒、取景器、快门和三脚架，脚架收在通道外侧。
function camera(parent,px,pz){
  // 三脚架的脚垫落在花箱旁的独立圆台，镜头避开左侧作品。
  parent.tube(navy,px,.33,pz,.57,.66);
  parent.tube(brass,px,.675,pz,tripod.r,.035);
  const s=new Shapes(parent.node);s.node.userData.precise=true;
  s.node.position.set(px,.695,pz);s.node.scale.setScalar(.69);
  s.node.rotation.y=.27;
  const x=0,z=0;
  for(let i=0;i<3;i++){
    const a=i*Math.PI*2/3;
    const leg=t=>[x+t*.56*Math.sin(a),1.39-t*1.36,z+t*.56*Math.cos(a)];
    s.beam(0x99552d,leg(0),leg(1),.048);
    s.beam(brass,leg(.66),leg(.76),.059);
    s.beam(navy,leg(.5),[x,.76,z],.023);
  }
  s.tube(brass,x,1.42,z,.21,.18);
  s.soft(navy,x,1.84,z,1.24,.78,.52);
  for(const k of sides)s.box(brass,x,1.84+k*.32,z,1.23,.076,.54);
  s.box(navy,x,2.25,z,.44,.24,.4);
  s.box(0x92eafe,x,2.26,z+.21,.25,.103,.026);
  s.tube(0xd45b3c,x+.41,2.26,z,.08,.11);
  for(const [d,r,c] of [[.25,.34,brass],[.36,.308,navy],[.47,.29,teal],[.51,.241,navy]]){
    s.tube(c,x,1.85,z+d,r,.12,lens);
  }
  s.orb(0x9ceafa,x-.08,1.93,z+.578,.046,.046,.025,true);
  s.finish(true);
}

function frontage(s,texture){
  const rand=random(1282);
  for(const k of sides){
    const x=k*(half+door)/2;
    s.box(teal,x,2,front,half-door,4,.28);
    for(const u of [door,half]){
      s.box(navy,k*u,2,front,.35,4,.54);
      for(const h of [.16,3.77])s.box(brass,k*u,h,front,.46,.25,.63);
      s.box(cream,k*u,2,front+.29,.14,3.34,.052);
      s.box(navy,k*u,2.47,front+.51,.32,.75,.29);
      s.box(lamp,k*u,2.47,front+.56,.286,.61,.29,null,true);
      glow(s.node,texture,0xffc878,k*u,2.47,front+.8,1.95,.55);
    }
    s.box(navy,k*5.15,.23,3.04,3.96,.46,1.8);
    s.box(brass,k*5.15,.46,3.04,4.01,.09,1.84);
    s.box(teal,k*5.15,.51,3.04,3.87,.065,1.72);
    for(let i=0;i<58;i++){
      const u=k*(3.37+rand()*3.56),v=2.42+rand()*1.21;
      if(k<0&&Math.hypot(u-tripod.x,v-tripod.z)<tripod.r+.18)continue;
      const y=.61+rand()*.19;
      s.rock(i%2?0x439966:0x206958,u,y,v,.29,.24,.28,[rand(),rand(),rand()]);
      s.rock([0xff8c71,0xffcd61,0xffefcd][i%3],u,y+.23,v,.105,.1,.103);
    }
    for(const x of [2.28,2.42])s.box(brass,k*x,.04,.36,.044,.007,10.94);
    for(let i=0;i<26;i++)s.box(0xffc875,k*2.35,.042,i*.41-4.77,.073,.008,.073,[0,Math.PI/4,0]);
  }
  camera(s,tripod.x,tripod.z);
}

export function pavilion(scene,texture){
  const s=new Shapes(scene);
  s.node.position.x=gallery.x;s.node.rotation.y=-gallery.angle;
  s.tube(navy,0,-.82,0,radius,1.56);
  s.tube(0xd6b083,0,-.05,0,radius,.08);
  s.cone(0x6b6564,0,-7.62,0,radius,13,[0,0,Math.PI]);
  // 木地板、地毯和两侧镶边避开环廊，入口没有隐形台阶。
  for(let i=0;i<27;i++)s.box(i%2?0xbd8555:0xcc976b,0,0,back+.2+i*.4,14.35,.04,.392);
  s.box(0x954337,0,.027,.36,5.12,.014,10.96);
  s.box(teal,0,2,back,half*2,4,.28);
  for(const k of sides){
    s.box(0x326671,k*half,2,(back+front)/2,.28,4,front-back);
    for(const h of [.19,3.91])s.box(brass,k*half,h,(back+front)/2,.34,.12,front-back);
    for(const x of [2.38,6.91])s.box(brass,k*x,2,back+.154,.066,4,.041);
  }
  s.box(navy,0,.17,back+.12,half*2,.34,.15);
  canopy(s);frontage(s,texture);exhibition(s,texture);s.finish(true);
}
