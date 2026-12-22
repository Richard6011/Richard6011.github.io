import * as T from 'three';
import {Shapes} from '../../world/shapes.js';
import {cable} from '../vehicles.js';
import {decal} from '../stage.js';

const fabric=0xf5f6ef,navy=0x172639,rubber=0x0b1825,blue=0x3084d7,teal=0x4afae0;
const shell=0x98afbf,pair=[-1,1],axle=[0,0,Math.PI/2];

// 每个轮廓用一组「高度、横向半径」定义。局部 +Y 朝近端，宽厚比单独设置，
// 因而能保留肩、肘、膝和踝的形状，改变骨长时不会把围度也一起拉长。
function profile(parent,color,depth,points){
  const geometry=new T.LatheGeometry(points.map(([h,r])=>new T.Vector2(r,h)),32);
  const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.66}));
  m.scale.z=depth;parent.add(m);
  return m;
}
function band(parent,y,rx,rz,width,color){
  profile(parent,color,rz/rx,[[y-width/2,0],[y-width/2,rx-.003],[y-width*.42,rx],[y+width*.42,rx],[y+width/2,rx-.003],[y+width/2,0]]);
}

// 头部没有独立姿态实录，使用无脸的训练假人，头盔和领口都跟随肩线。
function helmet(s){
  const parent=s.node;
  band(parent,.251,.058,.059,.124,rubber);
  band(parent,.25,.074,.074,.021,navy);
  profile(parent,fabric,1.1,[[.285,0],[.297,.059],[.33,.086],[.395,.1],[.457,.098],[.492,.085],[.516,.057],[.528,.021],[.529,0]]);
  const glass=profile(parent,navy,1.17,[[.335,0],[.361,.088],[.391,.1],[.428,.102],[.446,.095],[.45,0]]);
  glass.position.z=-.006;
  cable(s,teal,[[-.073,.404,-.087],[-.043,.395,-.115],[0,.392,-.127],[.043,.395,-.115],[.073,.404,-.087]],.0035);
  for(const k of pair){
    s.tube(navy,k*.099,.39,.003,.045,.02,axle);
    s.tube(fabric,k*.11,.39,.003,.037,.013,axle);
    s.tube(blue,k*.117,.39,.003,.024,.003,axle);
    s.tube(teal,k*.12,.39,.003,.012,.003,axle,true);
  }
}

export function trunk(root){
  const s=new Shapes(root);s.node.userData.precise=true;
  profile(s.node,navy,.56,[[-.366,0],[-.34,.135],[-.30,.19],[-.26,.20],[-.206,.166],[-.206,0]]);
  profile(s.node,fabric,.62,[[-.263,0],[-.26,.19],[-.235,.191],[-.16,.18],[-.08,.168],[.015,.177],[.101,.197],[.167,.201],[.194,.182],[.22,.133],[.241,.077],[.243,0]]);
  band(s.node,-.25,.192,.12,.012,blue);
  band(s.node,.229,.10,.08,.021,blue);
  helmet(s);
  // 合照中的两道胸带分别固定胸前传感器和侧腰控制盒。
  for(const [y,r] of [[.074,.197],[-.045,.178]])band(s.node,y,r,r*.63,.033,rubber);
  s.soft(navy,-.156,-.049,-.065,.063,.085,.045,[0,.78,0]);
  s.box(0x135d55,-.171,-.047,-.086,.057,.07,.01,[0,.78,0]);
  s.box(rubber,-.179,-.038,-.092,.031,.027,.01,[0,.78,0]);
  cable(s,rubber,[[0,.06,-.14],[-.013,-.12,-.149],[-.108,-.178,-.134],[-.18,-.079,-.095]],.0045);
  for(const k of pair){
    cable(s,blue,[[k*.091,.227,0],[k*.151,.21,-.042],[k*.187,.174,-.045]],.006);
    cable(s,blue,[[k*.183,-.229,-.026],[k*.165,-.08,-.03],[k*.183,.043,-.023]],.004);
  }
  decal(s.node,'WS63',{x:-.093,y:.153,z:-.113,width:.078,height:.022,yaw:Math.PI+.32,color:'#1755a9'});
  return s.finish();
}

// 每节外形以骨段中点为原点。实录上、下臂约 26 cm，大腿 42 cm、小腿 50 cm。
export const lengths=[.52,.26,.26,.26,.26,.42,.50,.42,.50];
export function limb(root,i){
  const s=new Shapes(root),p=s.node,sign=i===1||i===2||i===5||i===6?-1:1;
  if(i===1||i===3){
    profile(p,shell,1.04,[[-.163,0],[-.145,.036],[-.086,.046],[-.015,.054],[.1,.063],[.105,0]]);
    profile(p,fabric,1.02,[[.002,0],[.002,.076],[.1,.083],[.14,.079],[.18,.055],[.199,.026],[.2,0]]);
    band(p,.015,.078,.08,.011,blue);
    band(p,-.055,.056,.058,.032,rubber);
  }else if(i===2||i===4){
    profile(p,shell,1.12,[[-.136,0],[-.131,.03],[-.083,.033],[.017,.045],[.068,.05],[.126,.039],[.152,.02],[.159,0]]);
    band(p,.124,.042,.047,.038,navy);
    band(p,-.077,.039,.043,.031,rubber);
    // 手掌、拇指和四指是固定训练手套，无手指通道。
    s.soft(navy,0,-.164,0,.062,.087,.051);
    s.soft(shell,0,-.17,-.021,.05,.06,.018);
    s.soft(navy,-sign*.032,-.18,.009,.025,.063,.026,[0,0,-sign*.43]);
    for(let j=0;j<4;j++)s.soft(navy,(j-1.5)*.015,-.219,.009,.014,.046-(j===3?.012:0),.025,[-.32,0,0]);
  }else if(i===5||i===7){
    profile(p,shell,1.08,[[-.25,0],[-.238,.044],[-.2,.064],[-.128,.074],[.1,.086],[.1,0]]);
    profile(p,navy,1.19,[[-.117,0],[-.117,.099],[.055,.108],[.176,.109],[.226,.076],[.23,0]]);
    band(p,-.103,.101,.121,.013,blue);
    s.box(blue,sign*.106,.03,0,.005,.242,.024,[0,0,-sign*.033]);
    band(p,-.145,.078,.084,.033,rubber);
  }else{
    profile(p,shell,1.09,[[-.211,0],[-.194,.039],[-.087,.043],[.04,.056],[.12,.069],[.174,.067],[.233,.054],[.275,.03],[.28,0]]);
    band(p,.23,.059,.064,.045,navy);
    s.soft(fabric,0,.225,-.043,.088,.106,.043);
    band(p,-.126,.048,.053,.036,rubber);
  }
  return s.finish();
}

export function shoe(root){
  const s=new Shapes(root);
  // 导出的脚点最低为零。以它为鞋底着地点，鞋面沿人体正前方延伸。
  s.soft(rubber,0,.014,-.055,.126,.026,.257);
  s.soft(fabric,0,.032,-.055,.129,.024,.258);
  s.soft(navy,0,.066,-.026,.119,.087,.181,[-.21,0,0]);
  s.soft(shell,0,.054,-.128,.121,.047,.112);
  s.soft(blue,0,.074,.04,.114,.059,.047);
  for(let i=0;i<4;i++)s.soft(fabric,0,.114-i*.009,-.045-i*.018,.074,.006,.008);
  return s.finish();
}
