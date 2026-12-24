import test from 'node:test';
import assert from 'node:assert/strict';
import {ferris,gallery,stations,stops} from '../src/data.js';
import {ferrisLayout,toFerrisLocal,toFerrisWorld,ferrisFloor,wheelAngleAt,carPivotLocal,nearestBoardingCar,carEyeWorld} from '../src/world/ferris-layout.js';
import {floorAt,spawn,advance,motion,layout} from '../src/world/physics.js';
import {ferrisLook,FERRIS_DEFAULT_YAW,FERRIS_DEFAULT_PITCH} from '../src/world/ferris-ride.js';

function prepareLook(){
  const canvas=new EventTarget(),captures=new Set(),classes=new Set();
  canvas.setPointerCapture=id=>captures.add(id);
  canvas.hasPointerCapture=id=>captures.has(id);
  canvas.releasePointerCapture=id=>captures.delete(id);
  canvas.classList={add:c=>classes.add(c),remove:c=>classes.delete(c)};
  const look=ferrisLook(canvas);
  const send=(type,x,y,pointerType='mouse',pointerId=1,button=0)=>canvas.dispatchEvent(Object.assign(new Event(type),{
    pointerId,pointerType,button,clientX:x,clientY:y,isPrimary:pointerId===1
  }));
  look.enable(true);
  return {look,send,captures,classes};
}

test('摩天轮站点注册在摄影馆之后，出生点位于登舱平台且正对摩天轮',()=>{
  assert.equal(stations[7],gallery);
  assert.equal(stations[8],ferris);
  assert.ok(stops.includes(ferris));
  const p=spawn(ferris);
  assert.equal(floorAt(p.x,p.z),0);
  const local=toFerrisLocal(p.x,p.z);
  assert.ok(Math.abs(local.x)<1e-6);
  assert.ok(Math.abs(local.z-ferrisLayout.spawnDist)<1e-6);
  // 朝向指向摩天轮中心 (27, -45)
  const cross=(ferris.x-p.x)*Math.cos(p.yaw)-(ferris.z-p.z)*Math.sin(p.yaw);
  assert.ok(Math.abs(cross)<1e-6);
});

test('从环廊沿小路可连续走到登舱台，护栏、支架与吊舱区不能穿透',()=>{
  // 从环廊中心 (lz=14.48) 一直连续走到登舱口前 (lz=2.45)
  for(let lz=14.48;lz>=2.45;lz-=.08){
    const w=toFerrisWorld(0,lz);
    assert.equal(floorAt(w.x,w.z),0,`小路在 lz=${lz.toFixed(2)} 处中断`);
  }
  // 小路边界（含边缘贴栏走入岛面）平滑衔接且不能跨出护栏
  for(const lx of [-1.6,1.6]){
    for(let lz=11.6;lz>=6.7;lz-=.1){
      const w=toFerrisWorld(lx,lz);
      assert.equal(floorAt(w.x,w.z),0);
    }
    const outside=toFerrisWorld(Math.sign(lx)*2.1,9.5);
    assert.equal(floorAt(outside.x,outside.z),Infinity);
  }
  // 登舱安全护栏阻挡进入吊舱下方，A 字支架基座阻挡穿柱
  const underWheel=toFerrisWorld(0,1.2);
  assert.equal(floorAt(underWheel.x,underWheel.z),Infinity);
  const legHit=toFerrisWorld(4.3,3.1);
  assert.equal(floorAt(legHit.x,legHit.z),Infinity);
  // 从环廊连续奔跑可以直接踏上登舱台，并被登舱护栏稳稳拦住
  const start=toFerrisWorld(0,14.4);
  const walker={...spawn(ferris),x:start.x,z:start.z};
  const dx=ferris.x-start.x,dz=ferris.z-start.z;
  advance(walker,3,dx,dz,motion.run,false);
  const end=toFerrisLocal(walker.x,walker.z);
  assert.ok(end.z>=ferrisLayout.boardingZ+layout.body-1e-4&&end.z<2.8);
  assert.equal(ferrisFloor(walker.x,walker.z,layout.body),0);
});

test('登舱总是选中离地面最近的吊舱，整圈运转不触地且视线平滑升降',()=>{
  for(let t=0;t<60;t+=1.37){
    const a=wheelAngleAt(t);
    const chosen=nearestBoardingCar(a);
    const chosenPivot=carPivotLocal(a,chosen);
    for(let i=0;i<ferrisLayout.cars;i++){
      const pivot=carPivotLocal(a,i);
      assert.ok(chosenPivot.y<=pivot.y+1e-9);
      // 吊舱最底部在 pivot.y - 2.31 处，必须高于 y=0 平台
      assert.ok(pivot.y-2.31>.35);
    }
    const eye=carEyeWorld(a,chosen);
    assert.ok(eye.y>1.5&&eye.y<3.2);
  }
  // 完整旋转一圈后，乘客眼高应覆盖接近最低与最高两端
  let minY=Infinity,maxY=-Infinity;
  for(let t=0;t<60;t+=.5){
    const eye=carEyeWorld(wheelAngleAt(t),0);
    minY=Math.min(minY,eye.y);maxY=Math.max(maxY,eye.y);
  }
  assert.ok(minY<1.8&&maxY>22.5);
});

test('摩天轮视角支持鼠标与触屏 360° 自由环顾，暂停释放捕获且不同帧率平滑一致',()=>{
  const {look,send,captures,classes}=prepareLook();
  // 鼠标水平连续拖动可超过一整圈，俯仰受限幅保护
  send('pointerdown',400,300,'mouse',1,0);
  assert.ok(classes.has('dragging'));
  send('pointermove',-1400,1000,'mouse',1,0);
  const after=look.update(2);
  assert.ok(after.yaw-FERRIS_DEFAULT_YAW>Math.PI*2);
  assert.ok(after.pitch>=-1.18&&after.pitch<=.92);
  send('pointerup',-1400,1000,'mouse',1,0);
  assert.ok(!classes.has('dragging'));

  // 触屏只跟踪主手指，停用时释放捕获，重置回到朝向星轨广场
  look.reset();
  send('pointerdown',200,200,'touch',2); // 非主手指被忽略
  send('pointermove',400,200,'touch',2);
  assert.equal(look.update(1).yaw,FERRIS_DEFAULT_YAW);
  send('pointerdown',200,200,'touch',1);
  assert.ok(captures.has(1));
  send('pointermove',360,120,'touch',1);
  assert.ok(look.update(1).yaw<FERRIS_DEFAULT_YAW-.6);
  look.enable(false);
  assert.equal(captures.size,0);
  look.reset();
  assert.equal(look.update(0).yaw,FERRIS_DEFAULT_YAW);
  assert.equal(look.update(0).pitch,FERRIS_DEFAULT_PITCH);

  // 60 Hz 与 144 Hz 经过相同时间到达同一转角
  function sample(hz){
    const s=prepareLook();
    s.look.turn(1.2,.4);
    for(let i=0;i<hz/4;i++)s.look.update(1/hz);
    return s.look.update(0).yaw;
  }
  assert.ok(Math.abs(sample(60)-sample(144))<1e-8);
});
