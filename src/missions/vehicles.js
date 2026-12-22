import {Vector3,CatmullRomCurve3} from 'three';
import {Shapes} from '../world/shapes.js';

const ink=0x17212d,white=0xfff8e8,gold=0xd59b47,red=0xd93130,metal=0x9badb9;
const side=[0,0,Math.PI/2],front=[Math.PI/2,0,0];

// 按板宽缩放元件和双排针，保持不同底盘上焊盘、插口、散热鳍片的相对位置。
export function board(s,x,y,z,w,d,color=0x137c71){
  s.box(color,x,y,z,w,.003,d);
  s.box(ink,x,y+.004,z,w*.42,.006,d*.45);
  for(const k of [-1,1])for(let n=-2;n<=2;n++){
    s.box(n===2?metal:ink,x+k*w*.31,y+.003,z+n*d*.11,w*.065,.0025,d*.07);
    s.box(0xe3b363,x+k*w*.31,y+.004,z+n*d*.11,w*.026,.0012,d*.065);
  }
  for(let i=-3;i<=3;i++){
    s.box(0x435165,x+i*w*.055,y+.009,z,w*.023,.006,d*.42);
    for(const k of [-1,1])s.tube(gold,x+w*.429*k,y+.004,z+i*d*.11,.00125,.008);
  }
  for(const k of [-1,1]){
    s.box(metal,x+w*.19*k,y+.006,z-d*.49,w*.24,.009,d*.18);
    s.box(ink,x+w*.19*k,y+.006,z-d*.585,w*.19,.005,.0008);
    s.box(k>0?0x4afbdc:0xff4b45,x+w*.29*k,y+.003,z+d*.39,.004,.002,.003,null,true);
  }
}
export function cable(s,color,points,r=.0016){
  // 线束用平滑弧线连接接插件，再和同一车体上的杆件合批，避免折线在近景穿板。
  const curve=new CatmullRomCurve3(points.map(p=>new Vector3(...p)));
  const path=curve.getPoints(24);
  for(let i=1;i<path.length;i++)s.beam(color,path[i-1].toArray(),path[i].toArray(),r);
}
function camera(s,z,y){
  s.box(0x214451,0,y,z,.038,.036,.004);
  s.box(ink,0,y,z+.005,.023,.023,.009);
  s.tube(metal,0,y,z+.011,.011,.006,front);
  s.tube(ink,0,y,z+.015,.009,.008,front);
  s.tube(0x325575,0,y,z+.019,.006,.002,front);
  s.orb(0x7bf6ff,.002,y+.002,z+.021,.002,.002,.001,true);
  for(const k of [-1,1])for(const j of [-1,1])s.tube(gold,k*.015,y+j*.014,z+.003,.0015,.003,front);
}
function wheels(s,x,z,r,w,roller=false){
  for(const k of [-1,1]){
    const rim=k*(x+w/2);
    s.tube(ink,k*x,r,z,r*.93,w,side);
    s.tube(metal,rim,r,z,.58*r,.003,side);
    s.tube(ink,rim+k*.002,r,z,.45*r,.003,side);
    s.tube(gold,rim+k*.004,r,z,.19*r,.003,side);
    for(let i=0;i<12;i++){
      const a=Math.PI*i/6,sn=Math.sin(a),cs=Math.cos(a);
      if(roller)s.orb(0x364254,k*x,r+r*.87*cs,z+r*.87*sn,w*.61,.135*r,.22*r,false,[a,k*Math.sign(z)*.64,0]);
      else s.box(0x323842,k*x,r+r*.94*cs,z+r*.94*sn,w,.12*r,.33*r,[a,0,0]);
      if(i%2===0)s.tube(white,rim+k*.004,r+r*.32*cs,z+r*.32*sn,.046*r,.002,side);
    }
  }
}

// 按比赛特写搭出黄铜立柱、双轮、电池层、导航相机与独立侧视云台。局部 +Z 指向车头。
export function scout(scene){
  const s=new Shapes(scene);s.node.userData.precise=true;
  wheels(s,.053,0,.026,.018);
  for(const k of [-1,1]){
    s.orb(metal,0,.009,.053*k,.009,.009,.009);
    s.tube(ink,.024*k,.026,0,.014,.04,side);
    for(const j of [-1,1]){
      s.tube(gold,k*.041,.065,j*.051,.0025,.087);
      s.tube(metal,k*.041,.112,j*.051,.003,.004);
    }
    cable(s,k>0?red:ink,[[.038*k,.071,-.045],[.055*k,.076,-.002],[.053*k,.106,.023],[.021*k,.115,.019]]);
  }
  for(const y of [.017,.058,.103])s.box(white,0,y,0,.094,.004,.12);
  s.soft(0xbb3434,0,.08,-.006,.072,.034,.091);
  s.box(ink,0,.081,0,.074,.035,.018);
  s.box(gold,.021,.079,.049,.02,.011,.015);
  board(s,-.008,.108,-.014,.063,.062);
  s.box(0x12483e,0,.012,.045,.067,.004,.042);
  // 读卡线圈贴在底面，铜色回路沿边缘逐圈收拢。
  for(let i=0;i<4;i++)for(const k of [-1,1]){
    const x=.03-i*.0017,z=.018-i*.0017;
    s.box(gold,x*k,.0097,.045,.0007,.0005,2*z);
    s.box(gold,0,.0097,.045+z*k,2*x,.0005,.0007);
  }
  for(const k of [-1,1]){
    s.tube(metal,k*.038,.079,.051,.003,.011);
    cable(s,k>0?red:ink,[[.021+k*.004,.08,.057],[.01,.082+k*.005,.063],[-.024,.074+k*.004,.058],[-.034,.068,.04]],.0014);
  }
  cable(s,ink,[[-.029,.11,-.03],[-.042,.118,-.05],[-.042,.139,-.039],[-.032,.134,.003],[0,.131,0]],.002);
  camera(s,.054,.125);
  s.box(white,0,.039,.061,.059,.022,.004);
  for(let i=-2;i<=2;i++)for(const j of [-1,1])s.box(0xffec9d,i*.01,.039+j*.005,.064,.007,.007,.002,null,true);
  const car=s.finish();
  const arm=new Shapes(car);arm.node.userData.precise=true;
  arm.tube(ink,0,.133,0,.014,.019);
  arm.box(white,.021,.144,0,.06,.004,.016);
  arm.box(white,.048,.156,0,.004,.027,.018);
  arm.box(ink,.046,.162,0,.01,.025,.027);
  arm.tube(ink,.057,.162,0,.009,.013,side);
  arm.tube(metal,.062,.162,0,.0095,.002,side);
  arm.tube(ink,.064,.162,0,.007,.003,side);
  arm.tube(0x42bbdc,.0655,.162,0,.0044,.001,side,true);
  for(const k of [-1,1])arm.tube(gold,.052,.162+k*.009,.01,.0014,.002,side);
  const head=arm.finish();
  return {car,head};
}

// 智慧社区实拍为红色开放底盘。四组斜滚子轮允许车头朝向停车带时保持横移。
export function rover(scene){
  const s=new Shapes(scene);s.node.userData.precise=true;
  s.soft(ink,0,.067,0,.232,.023,.289);
  s.box(red,0,.133,0,.239,.01,.281);
  for(const k of [-1,1]){
    wheels(s,.13,.105*k,.053,.051,true);
    for(const j of [-1,1]){
      s.tube(gold,.103*k,.105,.087*j,.005,.075);
      s.tube(metal,.103*k,.14,.087*j,.008,.005);
      s.tube(metal,.061*k,.082,.105*j,.021,.073,side);
    }
    s.box(ink,.117*k,.114,0,.012,.071,.099);
    s.soft(red,k*.103,.152,0,.023,.024,.19);
    cable(s,k===1?white:ink,[[k*.084,.148,-.115],[k*.12,.207,-.084],[k*.076,.234,.028],[k*.04,.172,.084]],.004);
  }
  board(s,.02,.154,-.059,.112,.105,0xae2827);
  board(s,-.063,.15,.049,.069,.09);
  s.soft(ink,0,.175,.067,.084,.046,.076);
  s.tube(ink,0,.21,.067,.04,.041);
  s.tube(0x408ccb,0,.226,.067,.041,.006,null,true);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    s.tube(metal,.032*Math.cos(a),.246,.067+.032*Math.sin(a),.002,.003);
  }
  for(const k of [-1,1]){
    cable(s,k>0?red:ink,[[.072*k,.15,-.108],[.084*k,.183,-.081],[.075*k,.16,.035],[.048*k,.151,.121]],.0027);
    for(let n=0;n<6;n++)s.box(metal,k*.078,.139,.066-n*.014,.008,.002,.003);
  }
  s.tube(ink,0,.238,.067,.041,.015);
  s.box(metal,0,.19,.128,.079,.093,.007);
  camera(s,.133,.219);
  s.box(ink,.045,.185,.14,.038,.031,.014);
  s.tube(0x612f4c,.045,.185,.152,.013,.014,front);
  for(let i=-3;i<=3;i++)s.box(0xd2e5ea,i*.023,.119,.144,.016,.008,.005,null,true);
  return s.finish();
}
