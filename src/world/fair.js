import * as T from 'three';
import {Shapes} from './shapes.js';
import {decal} from '../missions/stage.js';
import {ferrisLayout,toFerrisWorld,wheelAngleAt,carPivotLocal,nearestBoardingCar,carEyeWorld} from './ferris-layout.js';

const navy=0x23465d,cream=0xffefce,brass=0xcc9044,light=0xffefac,woodA=0x7b533b,woodB=0x8b5f44;

function pathLamp(s,x,z,h,lamps){
  s.tube(navy,x,h*.5,z,.07,h);
  s.tube(navy,x,.24,z,.17,.48);
  s.tube(brass,x,.49,z,.19,.075);
  s.tube(brass,x,h-.28,z,.26,.075);
  s.tube(light,x,h,z,.2,.54,null,true);
  s.cone(navy,x,h+.4,z,.37,.34);
  s.orb(brass,x,h+.6,z,.06,.09,.06);
  if(lamps){
    const w=toFerrisWorld(x,z);
    lamps.push(w.x,h,w.z);
  }
}

// 吊舱四面开全景窗，保留底板、围栏、四角立柱、长椅与顶灯，从外部观感更精致且登舱后不遮挡视线。
// 舱深收窄至 1.64m，与外侧 z=±1.22m 的轮圈留出 0.4m 净空，旋转观景时不穿模也不贴脸遮挡。
function buildGondola(parent,tint){
  const s=new Shapes(parent);
  s.tube(navy,0,-.34,0,.066,.68);
  // 顶棚与舱内暖光顶灯
  s.box(tint,0,-.66,0,1.82,.18,1.76);
  s.box(cream,0,-.76,0,1.66,.05,1.62);
  s.box(0xffeb9c,0,-.8,0,.52,.04,.58,null,true);
  // 底板与两侧木质长椅
  s.box(woodA,0,-2.27,0,1.58,.08,1.58);
  for(const k of [-1,1]){
    s.box(woodB,k*.61,-1.97,0,.28,.09,1.32);
    s.box(navy,k*.62,-2.13,0,.18,.22,1.24);
  }
  // 四周下半身围板（中空围合，保证乘客观景视野通透）
  for(const k of [-1,1]){
    s.box(tint,k*.79,-1.96,0,.09,.68,1.62);
    s.box(cream,k*.81,-1.62,0,.11,.08,1.64);
    s.box(tint,0,-1.96,k*.78,1.64,.68,.09);
    s.box(cream,0,-1.62,k*.8,1.68,.08,.11);
    // 窗沿内侧黄铜扶手
    s.box(brass,k*.72,-1.48,0,.04,.04,1.4);
    s.box(brass,0,-1.48,k*.71,1.46,.04,.04);
  }
  // 四角立柱与顶部细框
  for(const kx of [-1,1])for(const kz of [-1,1]){
    s.box(cream,kx*.77,-1.2,kz*.76,.1,.94,.1);
    s.box(navy,kx*.79,-1.2,kz*.78,.045,.94,.045);
  }
  return s.finish();
}

// 连接东北环廊与摩天轮岛的木栈小路、入口牌楼和岛上登舱观景台。
function buildApproachAndDeck(stand,lamps){
  const {pathHalf,islandRadius,boardingZ}=ferrisLayout;
  const zMin=7.25,zMax=12.15,len=zMax-zMin,zMid=(zMin+zMax)/2;
  // 小路结构梁与铺装（顶面与环廊 y=0 齐平，止于圆岛边缘避免与圆台共面产生阴影条纹）
  stand.box(navy,0,-.36,zMid,pathHalf*2+.22,.64,len+.3);
  const plankCount=11;
  for(let i=0;i<plankCount;i++){
    const pz=zMin+(i+.5)*(len/plankCount);
    stand.box(i%2?woodA:woodB,0,-.042,pz,pathHalf*2,.08,len/plankCount-.025);
  }
  // 中轴导引星芒地砖与两侧黄铜压边
  for(let i=0;i<4;i++){
    const pz=7.9+i*1.15;
    stand.box(brass,0,.012,pz,.44,.016,.44,[0,Math.PI/4,0]);
    stand.box(light,0,.02,pz,.24,.014,.24,[0,Math.PI/4,0],true);
  }
  const railMin=7.12,railMax=11.78,railLen=railMax-railMin,railMid=(railMin+railMax)/2;
  for(const k of [-1,1]){
    stand.box(brass,k*(pathHalf-.1),.01,zMid,.09,.02,len);
    // 小路两侧护栏与立柱，止于环廊外沿入口门柱处，不探入环廊步道
    for(const y of [.42,1.0])stand.box(navy,k*(pathHalf+.02),y,railMid,.09,.09,railLen+.06);
    stand.box(brass,k*(pathHalf+.02),1.06,railMid,.1,.04,railLen+.08);
    for(let i=0;i<=4;i++){
      const pz=railMin+i*(railLen/4);
      stand.tube(navy,k*(pathHalf+.02),.52,pz,.055,1.06);
    }
    // 环廊入口两根迎宾灯柱与横匾
    const gateZ=railMax;
    pathLamp(stand,k*(pathHalf+.08),gateZ,3.45,lamps);
    // 沿小路两侧悬垂一串暖色小灯
    let prev;
    for(let j=0;j<=10;j++){
      const t=j/10,pz=gateZ-t*(gateZ-7.35);
      const py=3.35-.68*Math.sin(t*Math.PI);
      if(prev)stand.beam(navy,prev,[k*(pathHalf+.06),py,pz],.014);
      if(j>0&&j<10&&j%2===0)stand.orb(light,k*(pathHalf+.06),py-.06,pz,.08,.11,.08,true);
      prev=[k*(pathHalf+.06),py,pz];
    }
  }
  // 衔接环廊外沿左右缺口的护栏短杆（与 platform.js 跳过 i=48..50 的缺口严丝合缝）
  stand.beam(brass,[-2.81,1,11.93],[-(pathHalf+.02),1,11.78],.065);
  stand.tube(navy,3.57,.49,11.99,.058,1);
  stand.beam(brass,[3.57,1,11.99],[pathHalf+.02,1,11.78],.065);

  // 入口牌楼横额，在环廊漫步时一眼就能看到摩天轮小路入口
  stand.box(navy,0,3.26,11.78,pathHalf*2+.55,.26,.24);
  stand.box(brass,0,3.42,11.78,pathHalf*2+.62,.07,.28);
  stand.box(navy,0,3.26,11.78,2.9,.86,.32);
  for(const y of [2.84,3.68])stand.box(brass,0,y,11.78,2.98,.065,.36);
  for(const k of [-1,1]){
    decal(stand.node,'观 景 摩 天 轮',{width:2.55,height:.5,x:0,y:3.37,z:11.78+k*.175,yaw:k>0?0:Math.PI,color:'#ffefbe',size:72});
    decal(stand.node,'FERRIS WHEEL',{width:1.75,height:.24,x:0,y:3.03,z:11.78+k*.175,yaw:k>0?0:Math.PI,color:'#ffc966',size:46});
  }

  // 摩天轮岛面升级为与小路齐平（y=0）的登舱观景木台 + 后侧绿茵草坪
  stand.tube(0x375165,0,-3.22,0,7.58,6.2);
  stand.tube(brass,0,-.045,0,7.62,.09);
  stand.cone(0x695766,0,-10.8,0,7.5,13,[0,0,Math.PI]);
  // 整个圆岛表面先铺木栈底面（仅接收阴影不自投，避免浅色木面出现贴图条纹）
  const deckGeo=new T.CircleGeometry(7.55,64);
  const deckMat=new T.MeshStandardMaterial({color:0x7c543c,roughness:.84,metalness:.06});
  const deckMesh=new T.Mesh(deckGeo,deckMat);
  deckMesh.rotation.x=-Math.PI/2;deckMesh.position.y=.002;deckMesh.castShadow=false;deckMesh.receiveShadow=true;
  stand.node.add(deckMesh);
  // 后半侧观景绿坪（z <= 0，位于护栏之后，不参与行走）
  const lawnGeo=new T.CircleGeometry(7.32,48,0,Math.PI);
  const lawnMesh=new T.Mesh(lawnGeo,new T.MeshStandardMaterial({color:0x4b8460,roughness:.9}));
  lawnMesh.rotation.x=-Math.PI/2;lawnMesh.position.y=.014;lawnMesh.castShadow=false;lawnMesh.receiveShadow=true;
  stand.node.add(lawnMesh);
  // 登舱地毯与导向灯带，指向正中的登舱口
  stand.box(0x1f3e54,0,.012,4.7,2.6,.018,4.9);
  for(const k of [-1,1])stand.box(brass,k*1.32,.018,4.7,.06,.02,4.96);
  for(let i=0;i<5;i++)stand.box(light,0,.022,2.85+i*.95,.22,.014,.22,[0,Math.PI/4,0],true);

  // 前侧登舱安全护栏（沿 z = boardingZ 隔开旋转吊舱扫掠区，中央留出醒目登舱口样式）
  const gateHalf=1.35;
  for(const k of [-1,1]){
    // 两侧实体围栏（x = ±1.35 到 ±7.1）
    const xStart=k*gateHalf,xEnd=k*7.12,xMid=(xStart+xEnd)/2,w=Math.abs(xEnd-xStart);
    for(const y of [.42,.98])stand.box(navy,xMid,y,boardingZ,w,.08,.08);
    stand.box(brass,xMid,1.04,boardingZ,w+.04,.04,.09);
    for(const px of [gateHalf,3.2,5.1,7.08])stand.tube(navy,k*px,.52,boardingZ,.055,1.06);
    // 中央登舱门柱与顶球灯
    stand.tube(brass,k*gateHalf,.6,boardingZ,.09,1.2);
    stand.orb(light,k*gateHalf,1.3,boardingZ,.13,.13,.13,true);
    // 岛缘暖灯
    pathLamp(stand,k*2.15,7.2,3.1,lamps);
  }
  // 登舱口低矮黄铜礼宾绳（视觉上标示登舱位，并对应碰撞边界）
  stand.beam(0xe44d37,[-gateHalf,.72,boardingZ],[gateHalf,.72,boardingZ],.032);
  // 登舱口右侧提示立牌
  stand.tube(navy,2.15,.8,2.35,.045,1.6);
  stand.box(navy,2.15,1.52,2.35,1.22,.56,.08);
  stand.box(brass,2.15,1.52,2.35,1.28,.62,.04);
  decal(stand.node,'登 舱 口',{width:1.05,height:.34,x:2.15,y:1.58,z:2.4,color:'#ffefbe',size:64});
  decal(stand.node,'BOARDING',{width:.88,height:.17,x:2.15,y:1.36,z:2.4,color:'#ffc966',size:36});

  // 前半圆周护栏（避开小路入口 |x| < pathHalf）
  const segs=28,rad=islandRadius-.04;
  for(let i=0;i<segs;i++){
    const a0=Math.asin(boardingZ/rad)+i*(Math.PI-2*Math.asin(boardingZ/rad))/segs;
    const a1=Math.asin(boardingZ/rad)+(i+1)*(Math.PI-2*Math.asin(boardingZ/rad))/segs;
    const x0=Math.cos(a0)*rad,z0=Math.sin(a0)*rad;
    const x1=Math.cos(a1)*rad,z1=Math.sin(a1)*rad;
    if(Math.abs((x0+x1)/2)<pathHalf+.05&&z0>6.5)continue;
    stand.tube(navy,x0,.49,z0,.05,1);
    stand.beam(brass,[x0,1,z0],[x1,1,z1],.06);
  }

  // 四组 A 字支架着地黄铜基座
  for(const k of [-1,1])for(const j of [-1,1]){
    stand.box(navy,j*4.35,.16,3.1*k,1.9,.32,.96);
    stand.box(brass,j*4.35,.33,3.1*k,1.96,.06,1.02);
  }
}

export function wheel(scene,updates,lamps){
  const {center,yaw,hubY,radius,cars:count}=ferrisLayout;
  const stand=new Shapes(scene);
  stand.node.position.set(center.x,0,center.z);stand.node.rotation.y=yaw;
  buildApproachAndDeck(stand,lamps);
  for(const k of [-1,1])for(const j of [-1,1]){
    stand.beam(navy,[0,hubY,1.72*k],[j*5,.08,3*k],.361);
    stand.beam(cream,[0,hubY-1,1.98*k],[j*3.69,.08,3.2*k],.163);
  }
  stand.tube(navy,0,hubY,0,1.133,5.2,[Math.PI/2,0,0]);
  stand.tube(0xffbf51,0,hubY,0,.785,5.28,[Math.PI/2,0,0],true);
  stand.finish(true);
  // 双侧轮圈外扩至 z=±1.22 并用细桁架段拼合，既保留优雅轮廓又大幅减少座舱内的近景遮挡。
  const rimZ=1.22,frame=new Shapes(stand.node),cars=[];
  const rimSegs=count*2;
  for(let i=0;i<rimSegs;i++){
    const a0=i*Math.PI*2/rimSegs,a1=(i+1)*Math.PI*2/rimSegs;
    const x0=Math.sin(a0)*radius,y0=Math.cos(a0)*radius,x1=Math.sin(a1)*radius,y1=Math.cos(a1)*radius;
    const ix0=x0*.84,iy0=y0*.84,ix1=x1*.84,iy1=y1*.84;
    for(const k of [-1,1]){
      frame.beam(cream,[x0,y0,k*rimZ],[x1,y1,k*rimZ],.072);
      frame.beam(0xffd070,[ix0,iy0,k*rimZ],[ix1,iy1,k*rimZ],.05,true);
    }
  }
  for(let i=0;i<count;i++){
    const a=i*Math.PI*2/count,x=Math.sin(a)*radius,y=Math.cos(a)*radius;
    for(const k of [-1,1]){
      frame.beam(cream,[0,0,rimZ*k],[x,y,rimZ*k],.052);
      frame.beam(navy,[x,y,k*rimZ],[.84*radius*Math.sin(a+.449),.84*radius*Math.cos(a+.449),k*rimZ],.065);
      // 摩天轮外圈装饰暖光小灯泡，让夜晚与航拍中的摩天轮剪影更璀璨
      frame.orb(0xffe796,x,y,k*(rimZ+.13),.17,.17,.17,true);
      const midA=a+Math.PI/count;
      frame.orb(0xffc966,Math.sin(midA)*radius,Math.cos(midA)*radius,k*(rimZ+.11),.12,.12,.12,true);
    }
    frame.beam(navy,[x,y,-(rimZ+.12)],[x,y,rimZ+.12],.085);
    const tint=[0xe44d37,0x029489,0xffb143,0x3766a3][i%4];
    cars.push(buildGondola(stand.node,tint));
  }
  const rotor=frame.finish();rotor.position.y=hubY;
  let angle=0;
  // 吊舱绕轴公转并依靠重力保持正立，不随轮辐倒转。
  updates.push(t=>{
    angle=wheelAngleAt(t);
    rotor.rotation.z=-angle;
    cars.forEach((car,i)=>{
      const pos=carPivotLocal(angle,i);
      car.position.set(pos.x,pos.y,pos.z);
    });
  });
  return {
    getAngle:()=>angle,
    pickCar:()=>nearestBoardingCar(angle),
    eyeWorld:index=>carEyeWorld(angle,index)
  };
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
