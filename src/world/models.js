import * as T from 'three';
import {rover,scout} from '../missions/vehicles.js';
import {mannequin} from '../missions/motion/rig.js';
import {exhibitPose} from '../missions/motion/takes.js';
import {buildCar} from '../missions/ball-car.js';
import { Shapes } from './shapes.js';
import { places } from '../data.js';
import {rail,carriage} from './transit.js';
const steel=0x223346, ivory=0xfff3cd, orange=0xf86828, glass=0x0b2232;
// 广场展台也用同一段动捕实录。每隔三个采样点更新一次，避免远景反复计算同一姿态。
function wearable(parent,updates){
  const model=mannequin(parent);
  let last=-1;
  updates.push(t=>{
    const tick=Math.floor(t*20);
    if(tick===last)return;
    last=tick;model.pose(exhibitPose(tick/20));
  });
  model.pose(exhibitPose(0));
  return model.root;
}
// 漫游展台与赛场共用实物模型。只在广场放大比例，网页内的车道尺寸和动力学不受影响。
function exhibitCar(parent,id,updates){
  if(id==='ball'){
    const model=buildCar(parent);
    model.node.scale.setScalar(8.7);
    let lastScreen=-1;
    updates.push(t=>{
      model.tilt(.084*Math.sin(t*1.5));
      const x=9.2*Math.sin(t*1.5);
      model.ball.position.set(.125+x/100,.0076,0);
      model.aim.position.set(.125,.0059,.017);
      // 广场展台小屏按 10 Hz 刷新即可，避免每帧重绘 CanvasTexture 并向 GPU 上传纹理。
      const tick=Math.floor(t*10);
      if(tick!==lastScreen){lastScreen=tick;model.update({t,d:0,x,goal:0})}
    });
    return model.node;
  }
  if(id==='robo'){
    const {car,head}=scout(parent);car.scale.setScalar(15.1);
    updates.push(t=>head.rotation.y=1.57+1.57*Math.sin(t*.75));
    return car;
  }
  const car=rover(parent);car.scale.setScalar(8.1);return car;
}

export function exhibits(scene,texture,updates){
  const shells=new Shapes(scene);
  // 近景接触阴影使用渐变透明贴片。省去多层实时阴影贴图，也能避免轮胎看似悬空。
  function groundShade(parent,x,y,z,width,depth,opacity){
    const shade=new T.Mesh(new T.PlaneGeometry(width,depth),
      new T.MeshBasicMaterial({map:texture,color:0x0b0f23,transparent:true,opacity,depthWrite:false}));
    shade.position.set(x,y,z);shade.rotation.x=-Math.PI/2;parent.add(shade);
  }
  for(const p of places){
    const {x,z}=p, accent=p.id==='aic'?0xffca68:0xffefb4;
    shells.tube(steel,x,.07,z,1.94,.15);
    shells.tube(0xf1d7ac,x,.16,z,1.8,.07);
    shells.ring(accent,x,.207,z,1.65);
    shells.ring(accent,x,.21,z,1.37);
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18, d=i%3?.07:.14;
      shells.box(accent,x+1.51*Math.sin(a),.21,z+1.51*Math.cos(a),.025,.012,d,[0,a,0],true);
    }
    const group=new T.Group();scene.add(group);group.position.set(x,.2,z);group.rotation.y=-p.angle;
    groundShade(scene,x-.28,.025,z+.25,7.5,6.35,.91);
    groundShade(group,0,.014,0,3.7,3.5,.95);
    const model=p.id==='ws63'?wearable(group,updates):exhibitCar(group,p.id,updates);
    if(p.id==='ws63')model.scale.setScalar(1.29);
    if(model)updates.push(t=>model.rotation.y=(p.id==='aic'?-.46:p.id==='ws63'?1.03:.12)+.29*Math.sin(t*.7));
  }
  shells.finish();
}


const {radius,level}=rail;
// 以圆的切线为车厢纵轴，先把零件从车厢坐标系变换到环线坐标系，再一起实例化。
// 一个车组仅需要更新一个旋转量。车尾与下一节车头的间隔在整段弯道上保持相同。
function express(scene,trim,count){
  const train=new Shapes(scene),between=rail.gap;
  for(let j=0;j<count;j++){
    // 橙线第二节由可进入的空心车厢替代，乘客视角不会被实心窗挡住。
    if(trim===orange&&j===1)continue;
    const a=-between*j,sin=Math.sin(a),cos=Math.cos(a);
    const place=(x,z)=>[x*cos+(radius+z)*sin,-x*sin+(radius+z)*cos];
    const block=(c,x,y,z,w,h,d,lit=false,rounded=false)=>{
      const [u,v]=place(x,z);
      train[rounded?'soft':'box'](c,u,level+y,v,w,h,d,[0,a,0],lit);
    };
    block(ivory,0,1.73,0,8.3,2.81,2.91,false,true);
    block(trim,0,1.03,0,8.34,.84,2.94,false,true);
    block(steel,0,.42,0,7.55,.47,2.45);
    block(steel,0,3.14,0,4.3,.23,1.56,false,true);
    if(j)block(steel,4.25,1.6,0,.68,2.23,2.15);
    for(const k of [-1,1]){
      block(steel,0,2.07,k*1.448,7.7,1.14,.067);
      block(0xffcd65,0,1.04,k*1.48,8.25,.081,.066,true);
      for(let i=-3;i<=3;i++){
        block(i%3===1?0xffeaa5:0xffbf60,i,2.09,k*1.49,.82,.88,.047,true);
        block(0xb47a48,i,2.39,k*1.53,.84,.041,.05);
      }
      for(const i of [-2.9,-2,2,2.9]){
        const [x,z]=place(i,k);
        const axle=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),a);
        axle.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));
        train.tube(steel,x,level+.43,z,.4,.29,axle);
      }
      if(j===0)block(0xfffea0,4.18,1.01,k*.95,.18,.32,.51,true);
    }
    if(!j){
      block(glass,4.1,2.11,0,.26,1.12,2.51,false,true);
      // 车头顶部航标微光灯与受电弓装饰，让列车轮廓更立体
      block(0xfff0a6,3.4,3.26,0,.38,.18,.68,true);
      block(0xd59237,-1.2,3.45,0,.9,.08,1.25);
    }
  }
  return train.finish();
}

export function railway(scene,updates){
  const s=new Shapes(scene),count=144,arc=2*Math.PI/count;
  for(let i=0;i<count;i++){
    const a=i*arc,x=Math.sin(a),z=Math.cos(a);
    const beam=(d,y,width,h,c)=>s.box(c,x*d,y,z*d,d*arc+0.08,h,width,[0,a,0]);
    beam(radius,level-.55,4.14,.83,steel);
    for(const k of [-1,1]){
      beam(radius+2.05*k,level-.51,.13,.11,ivory);
      beam(radius+k,level-.06,.134,.2,0x996744);
    }
    // 轨枕横木与外沿航标小灯，打破高架铁轨纯色条带的粗糙感
    s.box(0x523c31,x*radius,level-.1,z*radius,.36,.12,2.75,[0,a,0]);
    if(i%6===0){
      s.tube(0xbf9776,x*radius,level-13,z*radius,.82,25);
      s.tube(steel,x*radius,level-5.43,z*radius,1.07,.8);
      s.orb(i%12===0?0xffc966:0x66e8f2,x*(radius-2.18),level-.18,z*(radius-2.18),.14,.14,.14,true);
      for(const k of [-1,1]){
        s.beam(steel,[x*radius,level-5.5,z*radius],[x*radius+4*k*z,level-.66,z*radius-4*k*x],.39);
      }
    }
  }
  s.finish();
  const amber=express(scene,orange,8),blue=express(scene,0x127f95,6);
  updates.push(t=>{
    amber.rotation.y=rail.angle(t);
    blue.rotation.y=.24+t*.119;
  });
  return carriage(scene,updates);
}
