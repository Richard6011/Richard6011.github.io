import {ferris} from '../data.js';

// 摩天轮底座、通往环廊的小路、登舱平台与吊舱运动共用同一组局部米制坐标。
// 局部 +Z 沿径向指向星轨广场与环廊，+X 向右侧展开，确保美术、碰撞和相机零错位。
const dist=Math.hypot(ferris.x,ferris.z);
const sin=ferris.x/dist,cos=-ferris.z/dist;

export const ferrisLayout={
  center:{x:ferris.x,z:ferris.z},
  dist,
  angle:ferris.angle,
  yaw:-ferris.angle,
  // 中心轴略抬高至 13.4m，使最低处吊舱底面在 y=0 平台上方保留约 0.45m 净空，绝不穿模。
  hubY:13.4,
  radius:10.571,
  cars:14,
  speed:.107,
  // 乘客视线落在吊舱全景窗正中，上下均留出足够空间，避免近裁剪面切到舱框。
  eyeOffsetY:-1.16,
  // 小路从环廊外沿（r≈40.8 -> z≈11.68）延伸至摩天轮岛面，两端留出重叠区消除衔接缝隙。
  pathHalf:2.0,
  pathStart:6.55,
  pathEnd:14.55,
  islandRadius:7.45,
  boardingZ:2.05,
  spawnDist:5.4,
  // 前侧两组 A 字支架的着地位置，碰撞层封住支架脚座防止人物穿柱。
  legBases:[
    {xMin:-5.35,xMax:-3.35,zMin:2.55,zMax:3.65},
    {xMin:3.35,xMax:5.35,zMin:2.55,zMax:3.65}
  ]
};

export function toFerrisLocal(wx,wz){
  const dx=wx-ferrisLayout.center.x,dz=wz-ferrisLayout.center.z;
  return {x:dx*cos+dz*sin,z:-dx*sin+dz*cos};
}

export function toFerrisWorld(lx,lz){
  return {
    x:ferrisLayout.center.x+lx*cos-lz*sin,
    z:ferrisLayout.center.z+lx*sin+lz*cos
  };
}

export function ferrisFloor(wx,wz,pad){
  const {x,z}=toFerrisLocal(wx,wz);
  const {pathHalf,pathStart,pathEnd,islandRadius,boardingZ,legBases}=ferrisLayout;
  // 1. 连接环廊与摩天轮岛的木栈小路
  if(z>=pathStart&&z<=pathEnd&&Math.abs(x)<=pathHalf-pad)return 0;
  // 2. 摩天轮前侧半圆登舱观景台（隔离后半侧与旋转吊舱扫掠区）
  if(Math.hypot(x,z)<=islandRadius-pad&&z>=boardingZ+pad){
    for(const leg of legBases){
      if(x>=leg.xMin-pad&&x<=leg.xMax+pad&&z>=leg.zMin-pad&&z<=leg.zMax+pad)return Infinity;
    }
    return 0;
  }
  return Infinity;
}

export function wheelAngleAt(t){
  return t*ferrisLayout.speed;
}

export function carPivotLocal(wheelAngle,index){
  const p=wheelAngle+index*(Math.PI*2/ferrisLayout.cars);
  return {
    x:Math.sin(p)*ferrisLayout.radius,
    y:ferrisLayout.hubY+Math.cos(p)*ferrisLayout.radius,
    z:0
  };
}

// 挑选此刻离登舱平台最低处最近的吊舱，让乘客自然从地面登舱并缓缓升空。
export function nearestBoardingCar(wheelAngle){
  let best=0,lowest=Infinity;
  for(let i=0;i<ferrisLayout.cars;i++){
    const {y}=carPivotLocal(wheelAngle,i);
    if(y<lowest){lowest=y;best=i}
  }
  return best;
}

export function carEyeWorld(wheelAngle,index){
  const local=carPivotLocal(wheelAngle,index);
  const world=toFerrisWorld(local.x,local.z);
  return {x:world.x,y:local.y+ferrisLayout.eyeOffsetY,z:world.z};
}
