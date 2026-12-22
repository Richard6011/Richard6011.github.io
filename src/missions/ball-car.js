import * as T from 'three';
import {Shapes} from '../world/shapes.js';
import {decal,shadow} from './stage.js';
import {board,cable} from './vehicles.js';

const steel=0x17232e,white=0xfffdf4,orange=0xff672b,cyan=0x04edd1;
const axle=[Math.PI/2,0,0];

// 参考电赛视频的黑色孔板、左右独立电路、侧屏和三角桁架。车头沿 +X，轨道随舵机绕 Z 旋转。
export function buildCar(scene){
  const s=new Shapes(scene);s.node.userData.precise=true;
  s.soft(steel,0,.044,0,.323,.027,.184);
  s.box(0x333c45,0,.061,0,.316,.009,.181);
  for(let i=-12;i<=12;i++)for(let j=-7;j<=7;j++)s.tube(0x101723,i*.012,.066,j*.011,.0025,.001);
  for(const k of [-1,1]){
    board(s,-.091,.078,k*.055,.089,.062,k>0?0x2b8e8e:0xdfeaed);
    board(s,.089,.073,k*.059,.061,.044,0x25484d);
    for(const j of [-1,1]){
      const x=.107*j,z=.096*k;
      s.tube(steel,x,.033,z,.032,.023,axle);
      s.tube(0x87a7c1,x,.033,k*.109,.022,.004,axle);
      s.tube(steel,x,.033,k*.112,.018,.004,axle);
      s.tube(0xcdd6dc,x,.033,k*.115,.007,.004,axle);
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        s.box(0x3e515e,x+Math.sin(a)*.013,.033+.013*Math.cos(a),k*.114,.002,.012,.003,[0,0,-a]);
      }
    }
    const z=.065*k;
    for(const j of [-1,1])s.box(white,j*.014,.19,z,.004,.25,.009);
    for(let i=0;i<10;i++){
      const dx=i%2?.014:-.014,y=.068+i*.024;
      s.beam(white,[dx,y,z],[-dx,y+.024,z],.0026);
    }
    s.box(white,0,.071,z,.045,.008,.025);
    s.box(white,-.125,.097,k*.014,.018,.067,.004);
    s.beam(white,[-.095,.068,k*.014],[-.125,.132,k*.014],.0025);
    cable(s,k>0?0xc83a2a:0x4172cc,[[-.06,.083,z],[-.05,.107,z+.014],[-.022,.105,z],[.009,.073,z],[.083,.091,z]]);
  }
  cable(s,steel,[[0,.311,0],[.02,.319,.07],[.022,.081,.074],[-.057,.087,.08]]);
  s.box(white,0,.312,0,.033,.009,.151);
  s.box(0x236b67,0,.303,0,.036,.004,.034);
  s.tube(steel,0,.294,0,.011,.016);
  s.tube(0x437dab,0,.285,0,.006,.004);
  s.box(steel,0,.062,.106,.131,.082,.013);
  s.box(0x255166,0,.063,.114,.116,.069,.004);
  decal(s.node,'H  /  TRACK',{width:.092,height:.023,y:.081,z:.117,color:'#8efff4'});
  for(let i=-14;i<=14;i++)s.box(cyan,i*.0036,.05+.01*Math.sin(i*.35),.117,.0036,.002,.001,null,true);
  s.box(steel,.116,.08,0,.042,.028,.041);
  s.box(white,.16,.042,0,.014,.019,.086);
  s.box(0x3bf7f0,.157,.059,0,.011,.007,.048,null,true);
  const node=s.finish();shadow(node,.57,.37);
  const arm=new Shapes(node);
  arm.box(white,.125,0,0,.25,.005,.02);
  for(const k of [-1,1])arm.box(white,.125,.004,k*.0084,.25,.01,.003);
  arm.box(white,.125,.003,.016,.25,.004,.013);
  for(let i=0;i<=250;i++)arm.box(i===125?orange:steel,i*.001,.0056,.014,.00034,.0005,i%10===5?.01:i%5?.003:.006);
  for(const x of [0,.25])arm.box(steel,x,.009,0,.002,.021,.02);
  const beam=arm.finish();beam.position.set(-.125,.132,0);
  const ball=new T.Mesh(new T.SphereGeometry(.005,32,20),new T.MeshStandardMaterial({color:0x8b9aa4,metalness:.55,roughness:.15}));
  beam.add(ball);
  const aim=new T.Mesh(new T.BoxGeometry(.003,.001,.021),new T.MeshBasicMaterial({color:cyan}));
  beam.add(aim);
  const servo=new T.Mesh(new T.CylinderGeometry(.005,.005,1),new T.MeshStandardMaterial({color:0xe0cc9d}));
  node.add(servo);
  // 连杆两端分别固定在底座和梁上，按真实端点更新长度和朝向，避免倾斜时脱节。
  const up=new T.Vector3(0,1,0),delta=new T.Vector3(),base=new T.Vector3(.116,.091,0);
  function tilt(angle){
    beam.rotation.z=angle;
    delta.set(-.125+.241*Math.cos(angle),.132+.241*Math.sin(angle),0).sub(base);
    servo.position.copy(base).addScaledVector(delta,.5);
    servo.scale.y=delta.length();servo.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  return {node,ball,beam,aim,tilt};
}
