import * as T from 'three';
import {Shapes} from './shapes.js';
import {decal} from '../missions/stage.js';

export function wheel(scene,updates){
  const stand=new Shapes(scene);
  stand.node.position.set(27,0,-45);stand.node.rotation.y=-.46;
  stand.tube(0x375165,0,-3.7,0,7.551,6);
  stand.tube(0x4b8460,0,-.596,0,7.621,.57);
  stand.cone(0x695766,0,-11,0,7.5,13,[0,0,Math.PI]);
  const navy=0x23465d,cream=0xffefce;
  for(const k of [-1,1])for(const j of [-1,1]){
    stand.beam(navy,[0,13,1.5*k],[j*5,-.31,3*k],.361);
    stand.beam(cream,[0,12,1.8*k],[j*3.69,-.284,3.2*k],.163);
  }
  stand.tube(navy,0,13,0,1.133,4.983,[Math.PI/2,0,0]);
  stand.tube(0xffbf51,0,13,0,.785,5.06,[Math.PI/2,0,0],true);
  stand.finish();
  const r=10.571,frame=new Shapes(stand.node),cars=[];
  for(const k of [-1,1]){
    frame.ring(cream,0,0,k*.87,r,[0,0,0],false);frame.ring(0xffd070,0,0,k*.87,r*.84,[0,0,0]);
  }
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7,x=Math.sin(a)*r,y=Math.cos(a)*r;
    for(const k of [-1,1]){
      frame.beam(cream,[0,0,.87*k],[x,y,.87*k],.058);
      frame.beam(navy,[x,y,k*.87],[.84*r*Math.sin(a+.449),.84*r*Math.cos(a+.449),k*.87],.083);
      // 摩天轮外圈装饰暖光小灯泡，让夜晚与航拍中的摩天轮剪影更璀璨
      frame.orb(0xffe796,x,y,k*1.04,.19,.19,.19,true);
      const midA=a+Math.PI/14;
      frame.orb(0xffc966,Math.sin(midA)*r,Math.cos(midA)*r,k*1.02,.13,.13,.13,true);
    }
    frame.beam(navy,[x,y,-1.08],[x,y,1.08],.098);
    const s=new Shapes(stand.node),tint=[0xe44d37,0x029489,0xffb143,0x3766a3][i%4];
    s.tube(navy,0,-.43,0,.066,.86);
    s.box(0xffebbc,0,-1.41,0,1.56,1.51,1.801);
    s.box(tint,0,-1.993,0,1.682,.718,1.889);
    s.box(tint,0,-.658,0,1.865,.215,2.016);
    s.box(0x185572,0,-1.186,0,1.314,.728,1.83);
    for(const k of [-1,1])s.box(cream,k*.28,-1.194,0,.054,.728,1.853);
    cars.push(s.finish());
  }
  const rotor=frame.finish();rotor.position.y=13;
  // 吊舱绕轴公转并依靠重力保持正立，不随轮辐倒转。
  updates.push(t=>{
    const a=t*.107;
    rotor.rotation.z=-a;
    cars.forEach((car,i)=>{const p=a+i*Math.PI/7;car.position.set(Math.sin(p)*r,13+Math.cos(p)*r,0)});
  });
}
export function airship(scene,updates){
  const s=new Shapes(scene);
  s.orb(0xffe4ad,0,0,0,6.54,2.16,2.15);
  s.orb(0xc6492e,0,.063,0,6.599,.618,2.213);
  for(const k of [-1,1]){
    s.box(0xd75832,-5.15,1.285*k,0,2.451,1.454,.151,[0,0,-.42*k]);
    s.box(0x214360,0,-2.136,k*.473,2.66,.674,.075);
    for(let i=-2;i<=2;i++)s.box(0xffe598,i*.472,-2.071,k*.526,.336,.314,.056,null,true);
  }
  s.box(0x1f485c,0,-2.254,0,2.775,.91,.964);
  decal(s.node,'LEVI EXPRESS',{x:0,y:.16,z:2.247,width:4.6,height:.738});
  const body=s.finish();
  updates.push(t=>{
    const a=t*.041+3.05;
    body.position.set(41*Math.sin(a),13+Math.sin(t*.263)*1.16,41*Math.cos(a));
    body.rotation.y=a;
  });
}
