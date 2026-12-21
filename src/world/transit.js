import * as T from 'three';
import {locations} from '../data.js';
import {Shapes} from './shapes.js';
import {decal} from '../missions/stage.js';

// 车身和座舱用同一组圆轨参数，切进车厢时不会出现两条轨迹之间的跳变。
export const rail={radius:67,level:7.8,gap:8.54/67,angle:t=>Math.PI+.24+t*.119};
const side=[0,0,Math.PI/2],steel=0x27384c,cream=0xffeec5,wood=0xb26638,brass=0xd59237;
export function carriage(scene,updates){
  const body=new Shapes(scene);
  body.box(steel,0,.42,0,7.55,.47,2.45);
  body.box(cream,0,.655,0,8.32,.21,2.87);
  for(let j=-7;j<=7;j++)body.box(j%2?0xb4764d:0xc88252,0,.769,j*.186,8.27,.025,.177);
  body.box(cream,0,3.064,0,8.32,.209,2.87);
  body.soft(steel,0,3.174,0,4.91,.24,1.71);
  body.box(0xffdb87,0,2.938,0,7.11,.054,.26,null,true);
  body.box(steel,4.25,1.62,0,.68,2.23,2.15);
  for(const k of [-1,1]){
    body.box(cream,0,1.005,k*1.411,8.31,.745,.093);
    body.box(0xf46723,0,1.012,k*1.471,8.3,.578,.062);
    body.box(wood,0,1.342,k*1.371,8.32,.094,.27);
    body.box(wood,0,2.823,k*1.414,8.32,.415,.109);
    body.box(cream,0,2.914,k*1.473,8.32,.283,.045);
    body.tube(brass,0,2.555,k*.984,.029,7.63,side);
    for(const j of [-3.8,-2.12,2.12,3.8]){
      body.box(steel,j,2.061,1.412*k,.146,1.51,.1);
      body.box(wood,j,2.077,1.341*k,.093,1.49,.052);
      body.tube(brass,j,2.075,1.185*k,.022,1.663);
      body.box(brass,j,2.679,k*1.203,.073,.066,.468);
    }
    for(let j=-3;j<=3;j++){
      if(j===0)continue;
      body.box(steel,j,2.501,k*.986,.054,.156,.032);
      body.ring(0xffdca2,j,2.342,k*.984,.09,[0,0,0],false);
    }
    for(const j of [-1,1]){
      body.soft(0x20485b,2.875*j,1.038,k*.87,1.526,.487,.744);
      body.soft(0x1a6771,2.875*j,1.476,k*1.201,1.55,.652,.119);
      body.soft(0x4a9596,2.875*j,1.29,k*.87,1.597,.124,.68);
      body.tube(steel,2.83*j,.408,k,.379,.286,[Math.PI/2,0,0]);
    }
    body.box(cream,4.03*k,1.83,0,.186,2.29,2.893);
    body.box(steel,3.918*k,1.799,0,.081,1.995,1.14);
    body.box(0x437180,3.871*k,2.074,0,.061,.735,.875);
  }
  const interior=body.finish();
  decal(interior,'云海环线   ·   LEVI',{x:0,y:2.798,z:-1.34,width:1.482,height:.281,bg:'#172a3b',color:'#ffdc8a'});
  updates.push(t=>{
    const a=rail.angle(t)-rail.gap;
    interior.rotation.y=a;interior.position.set(rail.radius*Math.sin(a),rail.level,rail.radius*Math.cos(a));
  });
  return interior;
}
export function passenger(car,camera,canvas){
  const button=document.querySelector('#ride span:last-of-type'),hud=document.querySelector('#hud');
  const label=document.querySelector('#location-name');
  const exit=document.createElement('button');exit.className='glass alight';hud.append(exit);
  let riding=false,pan=0,tilt=-.215,drag=null,near=locations[0];
  exit.hidden=true;
  exit.onclick=()=>document.querySelector('#ride').click();
  canvas.addEventListener('pointerdown',e=>{
    if(!riding)return;
    canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];
  });
  canvas.addEventListener('pointermove',e=>{
    if(!riding||!drag||!canvas.hasPointerCapture(e.pointerId))return;
    pan=T.MathUtils.clamp(pan-(e.clientX-drag[0])*.005,-1.24,1.24);
    tilt=T.MathUtils.clamp(tilt-(e.clientY-drag[1])*.004,-.53,.56);
    drag=[e.clientX,e.clientY];
  });
  canvas.addEventListener('lostpointercapture',()=>drag=null);
  return {
    get station(){return near.id},
    show(on){
      riding=on;exit.hidden=!on;hud.classList.toggle('riding',on);
      button.textContent=on?'下车':'乘车';pan=0;tilt=-.215;
    },
    move(){
      // 相机是车厢坐标系内的乘客。车身旋转和横移都先更新，再变换眼睛的位置。
      camera.position.set(0,2.16,-.327).applyQuaternion(car.quaternion).add(car.position);
      camera.rotation.set(tilt,car.rotation.y+pan,0,'YXZ');
      const distance=p=>Math.hypot(p.x-camera.position.x,p.z-camera.position.z);
      near=locations.reduce((best,p)=>distance(p)<distance(best)?p:best);
      if(label.textContent!=='环线列车')label.textContent='环线列车';
      const title='在「'+near.site+'」下车';
      if(exit.textContent!==title)exit.textContent=title;
    }
  };
}
