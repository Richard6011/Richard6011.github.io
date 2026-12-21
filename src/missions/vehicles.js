import {Shapes} from '../world/shapes.js';
import {decal} from './stage.js';

// 展示车统一以 +Z 为车头，车载相机固定在前端。车身尺寸按 60 cm 宽通道留出转弯余量。
export function rover(scene,trim){
  const s=new Shapes(scene),dark=0x152330,white=0xfff3d9,side=[0,0,Math.PI/2];
  s.soft(dark,0,.082,0,.244,.086,.31);
  s.soft(white,0,.161,0,.262,.105,.306);
  s.soft(trim,0,.142,0,.271,.051,.311);
  s.soft(dark,0,.198,.141,.187,.059,.055);
  for(const k of [-1,1]){
    s.orb(0x68ffec,k*.053,.201,.168,.018,.017,.009,true);
    s.box(0xffeb70,k*.093,.116,.157,.039,.016,.009,null,true);
    s.box(0xe83423,k*.083,.137,-.158,.054,.014,.007,null,true);
    for(const z of [-.107,.107]){
      s.tube(dark,.139*k,.057,z,.057,.051,side);
      s.tube(trim,.166*k,.057,z,.032,.008,side);
      for(let n=0;n<8;n++){
        const a=n*Math.PI/4;
        s.box(0x283848,.14*k,.058+.054*Math.cos(a),z+.054*Math.sin(a),.053,.011,.029,[a,.22*k,0]);
      }
    }
  }
  s.tube(dark,0,.233,-.032,.066,.051);
  s.tube(0x4bf7db,0,.26,-.032,.058,.009,null,true);
  s.tube(dark,0,.275,-.032,.058,.022);
  s.tube(trim,0,.289,-.032,.051,.01);
  s.tube(dark,.098,.271,-.12,.0041,.161);
  s.orb(trim,.098,.352,-.12,.009,.009,.009,true);
  decal(s.node,'LEVI',{x:0,y:.218,z:.073,width:.136,height:.041,flat:true,color:'#1a2d41'});
  return s.finish();
}
