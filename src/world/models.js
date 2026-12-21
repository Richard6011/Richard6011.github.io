import * as T from 'three';
import { Shapes,glow } from './shapes.js';
import { places } from '../data.js';
import {rail,carriage} from './transit.js';
const steel=0x223346, ivory=0xfff3cd, orange=0xf86828, glass=0x0b2232;
const side=[0,0,Math.PI/2];

function rover(root,texture,small=false) {
  const s=new Shapes(root);
  const trim=small?0x20c5c3:orange;
  s.soft(steel,0,.48,0,1.38,.43,1.83);
  s.soft(ivory,0,.91,0,1.4,.81,1.73);
  s.soft(trim,0,.73,0,1.445,.24,1.76);
  s.soft(glass,0,1.07,.787,1.23,.66,.26,[-.13,0,0]);
  for(const x of [-1,1]){
    s.orb(0x76ffff,x*.24,1.09,.928,.055,.11,.032,true);
    s.tube(steel,x*.46,.544,.89,.15,.1,[Math.PI/2,0,0]);
    s.orb(0xffea9b,x*.46,.544,.952,.115,.115,.04,true);
    glow(s.node,texture,0xffad54,x*.46,.544,1.0,.79);
    s.soft(trim,x*.71,1.16,-.26,.04,.13,1.02);
    for(let i=0;i<4;i++)s.box(steel,x*.715,.93,-.61+i*.115,.04,.1,.06);
    for(const z of [-.68,0,.68]){
      s.tube(0x17212b,.757*x,.34,z,.305,.315,side);
      s.tube(0x4e6472,.923*x,.34,z,.22,.04,side);
      s.tube(trim,.95*x,.34,z,.15,.041,side);
      s.tube(steel,.975*x,.34,z,.073,.05,side);
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        s.box(0x273240,.76*x,.34+Math.cos(a)*.307,z+Math.sin(a)*.307,.32,.058,.078,[a,0,0]);
      }
    }
  }
  s.tube(steel,0,1.345,-.08,.315,.125);
  s.tube(0x39f2f9,0,1.432,-.08,.255,.051,null,true);
  s.tube(steel,0,1.535,-.08,.253,.153);
  s.tube(trim,0,1.62,-.08,.251,.037);
  s.beam(steel,[.45,1.24,-.6],[.45,1.91,-.78],.018);
  s.orb(0xff7254,.45,1.91,-.78,.046,.046,.046,true);
  return s.finish();
}
function skeleton(root){
  const s=new Shapes(root),cyan=0x89f5fa;
  const connect=(a,b)=>{s.beam(ivory,a,b,.048);s.orb(cyan,...b,.082,.082,.082,true)};
  connect([0,.95,0],[0,1.6,0]);
  s.orb(steel,0,1.85,0,.18,.22,.17);
  s.soft(cyan,0,1.86,.127,.28,.08,.1,null,true);
  for(const k of [-1,1]){
    const hip=[.16*k,.95,0], knee=[.23*k,.51,.06], shoulder=[.31*k,1.54,0],elbow=[.62*k,1.54+k*.22,.06];
    connect([0,.95,0],hip);connect(hip,knee);connect(knee,[.28*k,.1,0]);
    connect([0,1.55,0],shoulder);connect(shoulder,elbow);connect(elbow,[.82*k,1.55+k*.57,.12]);
  }
  s.ring(0x94efff,0,1.12,-.42,1.24,[0,0,0]);
  return s.finish();
}
function balance(root,updates) {
  const s=new Shapes(root);
  s.soft(steel,0,.12,0,2.5,.23,.87);
  s.tube(ivory,0,.59,0,.115,.95);
  s.tube(orange,0,1,0,.16,.5,[Math.PI/2,0,0]);
  s.finish();
  const arm=new Shapes(root);
  arm.soft(ivory,0,0,0,2.9,.16,.41);
  for(let i=-13;i<=13;i++)arm.box(steel,i*.1,0,.21,.015,i%5?.067:.14,.025);
  const beam=arm.finish();beam.position.y=1.04;
  const ball=new Shapes(beam);
  ball.orb(0xff8621,0,.25,0,.17,.17,.17);
  const marble=ball.finish();
  // 仅作地标动效：滚动加速度与梁倾角方向相反，不用作项目实测曲线。
  updates.push(t=>{beam.rotation.z=.13*Math.sin(1.45*t);marble.position.x=.8*Math.sin(1.45*t)});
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
    let model;
    if(p.id==='ball')balance(group,updates);
    else if(p.id==='ws63')model=skeleton(group);
    else {
      model=rover(group,texture,p.id==='robo');
      for(const k of [-1,1])groundShade(model,.755*k,.02,0,1.22,3.0,.93);
      model.scale.setScalar(p.id==='aic'?1.29:1.19);
    }
    if(p.id==='ws63')model.scale.setScalar(1.29);
    if(model)updates.push(t=>model.rotation.y=(p.id==='aic'?-.46:.12)+.29*Math.sin(t*.7));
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
    if(!j)block(glass,4.1,2.11,0,.26,1.12,2.51,false,true);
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
    if(i%6===0){
      s.tube(0xbf9776,x*radius,level-13,z*radius,.82,25);
      s.tube(steel,x*radius,level-5.43,z*radius,1.07,.8);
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
