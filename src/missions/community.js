import * as T from 'three';
import {Shapes} from '../world/shapes.js';
import {studio,finishStage,decal,shadow} from './stage.js';
import {rover} from './vehicles.js';
import {signs} from '../logic.js';
import {bikes} from './parking.js';

const dark=0x172839,white=0xf1f2e4,amber=0xffb534,teal=0x34d8cd,blue=0x3773bc;
const half=Math.PI/2,axis=[half,0,0];
// 从右侧街道朝 -X 观察，屏幕右方是 -Z。楼牌顺序和第 169 帧实拍保持一致。
export const towers=[
  {name:signs[0].name,z:.486,color:0x50a895,count:3},
  {name:signs[1].name,z:.019,color:0xc47442,count:3},
  {name:'云海大厦',z:-.468,color:0x7196aa,count:2}
];

// 坐标轴与题图保持一致，右上角出发，+Z 朝下。内街、车位和任务地块都由同一副地垫定位。
function mat(scene,s){
  s.box(0x22354a,0,-.068,0,4.24,.127,4.24);
  s.box(0x2e3946,0,-.006,0,4.04,.012,4.04);
  for(const k of [-1,1]){
    for(const j of [0,1]){
      const x=j?0:2.054*k,z=j?2.054*k:0;
      s.box(dark,x,.06,z,j?4.19:.072,.15,j?.072:4.19);
      s.box(0x74cdda,x,.137,z,j?4.19:.072,.009,j?.072:4.19);
    }
    for(let i=0;i<21;i++)s.box(white,k*2.054,.144,i*.195-1.95,.05,.006,i%5?.008:.023);
  }
  function edge(x,z,w,h){
    s.box(0x3e5060,x,.006,z,w,.012,h);
    for(const k of [-1,1]){
      s.box(white,x+k*w/2,.014,z,.018,.014,h+.014);
      s.box(white,x,.014,z+k*h/2,w,.014,.018);
    }
  }
  edge(-.316,-1.104,2.16,.604);edge(-.9,.306,.988,2.2);
  edge(.487,.304,.56,2.19);
  for(let i=0;i<3;i++)edge(1.685,1.702-i*.62,.606,.598);
  edge(1.685,-.764,.606,1.29);
  // 起点框单独绘制，不能用高出路面的色块盖住小车轮胎。
  for(const z of [-1.99,-1.419])s.box(amber,1.683,.004,z,.63,.006,.018);
  s.box(amber,1.374,.004,-1.704,.016,.006,.583);
  for(let n=0;n<2;n++)for(let j=0;j<8;j++){
    const d=j*.072;
    s.box(white,n?-.107:.393-d,.006,n?.511+d:-1.71,n?.531:.039,.01,n?.039:.531);
  }
  s.box(white,.445,.006,-1.71,.02,.01,.59);
  s.box(white,-.107,.006,.31,.59,.01,.02);
  for(const [x,z,label,c,w] of [
    [-.272,-1.15,'A 区','#83e8d8',.44],[-.88,.42,'B 区','#83e8d8',.43],
    [1.695,-1.938,'START','#ffc054',.34],[1.69,-1.296,'P  /  E-BIKE','#ffcf68',.51],
    [0,2.044,'AIC    /    智慧社区     ·     2026','#102a40',1.05]
  ])decal(scene,label,{x,z,y:z>2?.145:.026,width:w,height:z>2?.07:.1,flat:true,color:c});
  for(const [x,z,a] of [[-1.17,-1.71,-half],[-1.72,-.747,Math.PI],[-.849,1.7,half],[1.067,-.19,0]]){
    for(const k of [-1,1])s.box(0x6a8c94,x+k*.045*Math.cos(a),.004,z-k*.045*Math.sin(a),.022,.005,.132,[0,a-.74*k,0]);
  }
}

function building(s,x,z,name,yaw,color,count,thermal=false){
  const g=new Shapes(s.node);g.node.position.set(x,.017,z);g.node.rotation.y=yaw;
  g.box(white,0,.314,0,.354,.628,.228);
  g.box(color,0,.014,0,.382,.028,.26);
  g.box(color,0,.637,0,.38,.026,.249);
  g.box(white,.066,.675,-.02,.14,.053,.125);
  for(let j=0;j<6;j++){
    const y=.079+j*.084;
    g.box(color,0,y,.116,.317,.055,.006);
    for(let i=-3;i<=3;i++)g.box((i+j)%3?0x254358:0x5191a6,i*.044,y,.12,.036,.035,.007);
    for(const k of [-1,1]){
      g.box(white,k*.17,.31,.123,.014,.579,.019);
      for(let i=-1;i<2;i++)g.box(0x477587,k*.178,y,i*.051,.004,.033,.032);
    }
  }
  decal(g.node,name,{width:.308,height:.074,y:.566,z:.123,bg:'#ffffed',color:'#16263c'});
  const tokens=[];
  for(let i=0;i<count;i++){
    const a=(i%2?-.077:.063),y=.075+((i*2+1)%6)*.084;
    g.orb(0xff5b20,a,y,.134,.022,.03,.009,true);
    g.cone(0xff4919,a,y+.019,.134,.018,.036,[0,0,-.29],true);
    g.orb(0xffed5a,a,y-.007,.142,.012,.015,.005,true);
  }
  if(thermal){
    const spot=new T.Mesh(new T.BoxGeometry(.274,.051,.012),new T.MeshBasicMaterial({color:0xff672d}));
    spot.position.z=.135;g.node.add(spot);tokens.push(spot);
  }
  finishStage(g);
  return tokens[0];
}

function signal(scene,x,z,yaw){
  const s=new Shapes(scene);s.node.position.set(x,.002,z);s.node.rotation.y=yaw;
  for(const k of [-1,1]){
    s.box(dark,k*.292,.247,0,.023,.494,.026);
    s.box(white,k*.292,.012,0,.052,.024,.103);
    for(let i=0;i<3;i++)s.box(amber,k*.292,.044+i*.062,0,.026,.027,.028);
  }
  s.soft(0x101922,0,.517,0,.621,.195,.059);
  const bulbs=[-.196,0,.196].map(dx=>{
    s.tube(0x466071,dx,.516,.037,.075,.03,axis);
    const lamp=new T.Mesh(new T.SphereGeometry(.06,24,16),new T.MeshBasicMaterial());
    lamp.scale.z=.55;lamp.position.set(dx,.516,.056);s.node.add(lamp);return lamp;
  });
  finishStage(s);
  return mode=>{
    const lit=['红灯','黄灯','绿灯'].indexOf(mode);
    bulbs.forEach((b,i)=>b.material.color.set(mode==='反光'&&i===2?0xfffcf5:lit===i?[0xff2517,0xffb107,0x1aff75][i]:0x263343));
  };
}
function people(s,x,z,n,angle){
  for(let i=0;i<n;i++){
    const a=(i-(n-1)/2)*.113,dx=x+a*Math.cos(angle),dz=z-a*Math.sin(angle);
    const c=[0x18c6c9,0xffb649,0xdf5375,0x407acf][i];
    s.tube(white,dx,.026,dz,.047,.015);
    s.orb(0xffc7a1,dx,.206,dz,.032,.038,.032);
    s.orb(dark,dx,.224,dz,.035,.025,.035);
    s.soft(c,dx,.129,dz,.068,.104,.044,[0,angle,0]);
    for(const k of [-1,1]){
      const u=Math.cos(angle)*k,v=-Math.sin(angle)*k;
      s.beam(c,[dx+u*.03,.166,dz+v*.03],[dx+u*.043,.117,dz+v*.043],.011);
      s.orb(0xffc7a1,dx+u*.043,.11,dz+v*.043,.009,.013,.009);
      s.soft(dark,dx+u*.021,.041,dz+v*.021,.027,.019,.044,[0,angle,0]);
    }
    for(const k of [-1,1])s.tube(dark,dx+.021*k*Math.cos(angle),.068,dz-.021*k*Math.sin(angle),.012,.089);
  }
}
function bike(s,x,z,i,down){
  const c=i%2?teal:amber;
  for(const k of [-1,1]){
    s.tube(dark,x+k*.084,down?.038:.065,z,.044,.026,down?null:axis);
    s.tube(0x9ab6c1,x+k*.084,down?.044:.065,z,.026,.032,down?null:axis);
  }
  // 实拍中可辨认前叉、脚踏、靠背和后挡泥板。倒伏时把把手沿地面放平。
  s.box(c,x,down?.046:.079,z,.19,.028,.038);
  s.soft(c,x+.061,down?.048:.107,z,.093,.042,.052);
  s.soft(dark,x-.019,down?.055:.097,z,.055,.009,.04);
  for(const k of [-1,1]){
    s.box(dark,x-.071,down?.054+k*.036:.208,z+(down?.11:k*.036),.023,down?.024:.019,down?.017:.023);
    s.beam(0x8997a1,[x-.084,down?.044:.065,z+.016*k],[x-.073,down?.05:.156,z+(down?.062:0)],.004);
    if(!down)s.beam(c,[x+.08,.109,z+.018*k],[x+.096,.148,z+.018*k],.005);
  }
  s.soft(0xf7482d,x+.103,down?.053:.114,z,.014,.012,.029);
  s.soft(white,x-.084,down?.056:.183,z+(down?.084:0),.015,.022,.034,null,true);
  s.box(dark,x+.052,down?.06:.129,z,.081,.025,.046);
  s.beam(c,[x-.089,.05,z],[x-.067,down?.054:.208,z+(down?.11:0)],.014);
  s.box(dark,x-.067,down?.054:.208,z+(down?.11:0),.021,down?.093:.017,down?.024:.091);
}
export const plates=['苏A·N325J','苏A·K6198','苏A·F7206'];
function parking(s){
  plates.forEach((plate,i)=>{
    const z=1.702-.62*i;
    s.soft(blue,1.731,.122,z,.326,.184,.437);
    s.soft(0x2155a0,1.758,.225,z,.237,.127,.346);
    s.box(0x183344,1.636,.237,z,.012,.078,.288);
    s.box(dark,1.553,.114,z,.017,.073,.386);
    for(const k of [-1,1]){
      s.box(0xff6448,1.549,.172,z+k*.152,.019,.035,.087,null,true);
      for(const p of [-1,1])s.tube(dark,1.72+k*.103,.059,z+p*.205,.051,.044,axis);
    }
    decal(s.node,plate,{x:1.541,y:.115,z,yaw:-half,width:.202,height:.056,bg:'#195bdf'});
  });
  // 两种姿态分别合批，仅切换可见性，避免试验中不断重建网格和烘焙阴影。
  const slots=bikes.map(({x,z,down},i)=>{
    const models=[false,true].map(fallen=>{
      const body=new Shapes(s.node);
      bike(body,x,z-(fallen?.049:0),i,fallen);
      return body.finish();
    });
    const set=fallen=>{models[0].visible=!fallen;models[1].visible=fallen};
    set(down);
    return set;
  });
  bike(s,-.175,-.973,1,false);bike(s,-.818,.11,2,false);
  for(let i=0;i<4;i++){
    const c=[0x4189eb,0xe1473f,0x32b17a,0x8e9ca5][i],z=.82+i*.153;
    s.soft(c,.57,.101,z,.169,.161,.128);
    s.box(dark,.57,.184,z,.14,.009,.116);
    s.box(c,i%2?.57:.511,i%2?.2:.259,z,.182,.02,.138,[0,0,i%2?0:1.26]);
    s.box(white,.656,.122,z,.004,.055,.051);
  }
  return slots;
}

export function field(scene){
  studio(scene,2.76);
  const s=new Shapes(scene);
  mat(scene,s);
  const slots=parking(s);
  people(s,-1.087,-1.23,3,0);people(s,-1.255,-1.044,2,half);people(s,-.851,-.952,3,0);
  people(s,-.948,-.608,3,0);people(s,-.56,.09,3,half);people(s,-1.192,.178,2,half);
  for(const {z,name,color,count} of towers)building(s,.51,z,name,half,color,count);
  const hotspot=building(s,-1.148,1.01,'D 楼',-half,0x976c55,0,true);
  const lights=[signal(scene,-.302,-1.71,half),signal(scene,-.107,1.292,Math.PI)];
  s.box(0xeec891,-.797,.217,1.141,.57,.403,.253);
  s.box(0x526675,-.797,.428,1.141,.597,.037,.294);
  const needles=[];
  for(const k of [-1,1]){
    s.tube(dark,-.797+k*.126,.28,1.287,.103,.049,axis);
    s.tube(white,-.797+k*.126,.28,1.314,.094,.011,axis);
    const x=-.797+k*.126;
    for(let i=-10;i<=10;i++){
      const a=i*Math.PI*.075;
      s.box(dark,x-.076*Math.sin(a),.28+.076*Math.cos(a),1.321,.002,.01+(i%5===0?.007:0),.001,[0,0,a]);
    }
    s.tube(dark,x,.28,1.332,.007,.008,axis);
    const hand=new T.Mesh(new T.BoxGeometry(.005,.071,.004).translate(0,.0355,0),new T.MeshBasicMaterial({color:0xe5451d}));
    hand.position.set(x,.28,1.326);scene.add(hand);needles.push(hand);
  }
  decal(s.node,'235.1 kWh',{x:-.797,y:.104,z:1.277,width:.355,height:.084,bg:'#172635',color:'#74ffd9'});
  const sign=new Shapes(scene);
  sign.tube(dark,0,.142,0,.012,.286);
  sign.tube(teal,0,.015,0,.068,.027);sign.tube(0xfb3224,0,.298,0,.112,.024,axis);
  sign.tube(white,0,.298,.013,.091,.009,axis);
  const arrows=[0,1].map(branch=>{
    const arrow=new Shapes(sign.node);
    if(branch){
      arrow.box(dark,.029,.276,.024,.017,.083,.007);
      arrow.box(dark,0,.313,.024,.073,.017,.007);
      arrow.cone(dark,-.042,.313,.025,.029,.046,[0,0,half]);
    }else{
      arrow.box(dark,0,.289,.024,.016,.123,.007);
      arrow.cone(dark,0,.346,.025,.04,.052);
    }
    return arrow.finish();
  });
  sign.box(0xe52920,0,.3,.036,.209,.022,.015,[0,0,-.8]);
  const stop=sign.finish();
  finishStage(s);
  const car=rover(scene);shadow(car,.61,.72);
  return {car,hotspot,stop,lights,needles,slots,arrows};
}
