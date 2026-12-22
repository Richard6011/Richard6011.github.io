import * as T from 'three';
import {Shapes} from '../world/shapes.js';
import {shadow} from './stage.js';
import {chassis,topPlate,telemetryScreen,deck,pivot,lens} from './ball-chassis.js';
import {cable} from './vehicles.js';

const steel=0x17232e,white=0xfffdf4,orange=0xff672b,cyan=0x04edd1;
const axle=[Math.PI/2,0,0];

// 参考电赛视频的黑色孔板、左右独立电路、侧屏和三角桁架。车头沿 +X，轨道随舵机绕 Z 旋转。
export function buildCar(scene){
  const node=new T.Group();scene.add(node);
  const roll=chassis(node);
  const s=new Shapes(node);s.node.userData.precise=true;
  topPlate(s);
  const screen=telemetryScreen(s);
  // 两根镂空立柱留出中间的图传视野。沿外缘布线，避免摄像头俯看时被线束挡住。
  for(const k of [-1,1]){
    const z=.066*k;
    s.box(white,0,deck+.005,z,.049,.01,.028);
    for(const j of [-1,1]){
      for(const t of [-1,1])s.box(white,j*.014,.23,z+t*.006,.004,.25,.004);
      s.tube(steel,j*.019,deck+.011,z,.002,.003);
      for(let i=0;i<9;i++){
        const dx=i%2?.014:-.014,y=deck+.009+i*.027;
        s.beam(white,[dx,y,z+j*.006],[-dx,y+.027,z+j*.006],.0021);
        if(i%2===0)s.box(white,j*.014,y,z,.004,.004,.014);
      }
    }
    // 视频中车头侧的三角架是定轴，舵机在另一端推动连杆。
    const h=k*.016;
    s.box(white,.125,.139,h,.01,.073,.005);
    s.box(white,.119,.108,h,.078,.008,.008);
    for(const x of [.084,.152])s.beam(white,[x,.11,h],[.125,pivot,h],.0029);
    s.tube(white,.125,pivot,h,.008,.006,axle);
    s.tube(steel,.125,pivot,k*.02,.004,.004,axle);
    s.box(0x204767,-.119,.118,k*.013,.036,.025,.007);
    s.tube(white,-.119,.132,k*.012,.008,.006,axle);
  }
  s.tube(steel,.125,pivot,0,.003,.042,axle);
  s.box(steel,-.119,.118,0,.035,.028,.021);
  s.tube(0xb9c6cf,-.119,.132,0,.003,.032,axle);
  s.box(white,0,.357,0,.037,.009,.154);
  s.box(0x236b67,0,.35,0,.036,.004,.034);
  for(const x of [-.014,.014])for(const z of [-.013,.013])s.tube(steel,x,.356,z,.002,.013);
  s.box(steel,0,.345,0,.021,.006,.021);
  s.tube(steel,0,lens+.006,0,.009,.013);
  s.tube(0x437dab,0,lens,0,.006,.002);
  cable(s,steel,[[.013,.35,0],[.032,.368,-.041],[.018,.341,-.076],[.021,.218,-.078],[.022,.142,-.077],[-.064,.132,-.078]]);
  const upper=s.finish();node.userData.upper=upper;
  shadow(node,.57,.37);
  const arm=new Shapes(upper);
  arm.box(white,.125,0,0,.25,.005,.02);
  for(const k of [-1,1])arm.box(white,.125,.004,k*.0084,.25,.01,.003);
  arm.box(white,.125,.003,.016,.25,.004,.013);
  for(let i=0;i<=250;i++)arm.box(i===125?orange:steel,i*.001,.0056,.014,.00034,.0005,i%10===5?.01:i%5?.003:.006);
  for(const x of [0,.25])arm.box(steel,x,.009,0,.002,.021,.02);
  const beam=arm.finish();beam.position.set(-.125,pivot,0);
  const ball=new T.Mesh(new T.SphereGeometry(.005,32,20),new T.MeshStandardMaterial({color:0x8b9aa4,metalness:.55,roughness:.15}));
  beam.add(ball);
  const aim=new T.Mesh(new T.BoxGeometry(.003,.001,.021),new T.MeshBasicMaterial({color:cyan}));
  beam.add(aim);
  const servo=new T.Mesh(new T.CylinderGeometry(.005,.005,1),new T.MeshStandardMaterial({color:0xe0cc9d}));
  upper.add(servo);
  // 连杆两端分别固定在底座和梁上，按真实端点更新长度和朝向，避免倾斜时脱节。
  const up=new T.Vector3(0,1,0),delta=new T.Vector3(),base=new T.Vector3(-.119,.132,0);
  function tilt(angle){
    beam.rotation.z=angle;
    const cos=Math.cos(angle),sin=Math.sin(angle);
    beam.position.set(.125-.25*cos,pivot-.25*sin,0);
    delta.set(.125-.244*cos,pivot-.244*sin,0).sub(base);
    servo.position.copy(base).addScaledVector(delta,.5);
    servo.scale.y=delta.length();servo.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  return {node,ball,beam,aim,tilt,update(state){roll(state.d);screen(state)}};
}
