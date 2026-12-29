import test from 'node:test';
import assert from 'node:assert/strict';
import {rideLook} from '../src/world/ride-look.js';

// 用带偏移量的画布模拟嵌入式页面。不能假定鼠标位置总是从窗口左上角算起。
function prepare(){
  const canvas=new EventTarget(),captures=new Set();
  canvas.getBoundingClientRect=()=>({left:40,top:30,width:960,height:540});
  canvas.setPointerCapture=id=>captures.add(id);
  canvas.hasPointerCapture=id=>captures.has(id);
  canvas.releasePointerCapture=id=>captures.delete(id);
  const look=rideLook(canvas);
  const send=(type,x,y,pointerType='mouse',pointerId=1)=>canvas.dispatchEvent(Object.assign(new Event(type),{
    pointerId,pointerType,clientX:x+40,clientY:y+30,buttons:0,isPrimary:pointerId===1
  }));
  look.enable(true);
  return {look,send,captures};
}

test('观光车无按键环视，回到画面中央自动回正，不捕获鼠标',()=>{
  const {look,send,captures}=prepare();
  send('pointermove',120,90);
  const left=look.update(1);
  assert.ok(left.pan>.9&&left.tilt>.2);
  send('pointerdown',120,90);assert.equal(captures.size,0);
  send('pointermove',930,470);
  const right=look.update(1);
  assert.ok(right.pan< -1&&right.tilt<-.4);
  send('pointermove',481,273);
  const front=look.update(1);
  assert.ok(Math.abs(front.pan)<.00001&&Math.abs(front.tilt+.215)<.00001);
});

test('乘车环视在 60 Hz 首帧响应超过四成，100 ms 内完成九成以上',()=>{
  const {look,send}=prepare();
  send('pointermove',0,270);
  const first=look.update(1/60).pan;
  const near=look.update(5/60).pan;
  const end=look.update(1).pan;
  assert.ok(first/end>.4&&near/end>.9&&near<end);
});

test('触屏只跟随按下的手指，暂停时取消捕获，重新上车重置视线',()=>{
  const {look,send,captures}=prepare();
  send('pointermove',80,10,'touch');assert.equal(look.update(1).pan,0);
  send('pointerdown',100,200,'touch');
  send('pointermove',350,100,'touch',2);
  assert.equal(look.update(1).pan,0);
  send('pointermove',300,100,'touch');
  assert.ok(look.update(1).pan<-.99);assert.ok(captures.has(1));
  look.enable(false);assert.equal(captures.size,0);
  send('pointermove',0,0);
  look.enable(true);send('pointermove',100,100,'touch');
  assert.ok(look.update(1).pan<-.99);
  look.reset();assert.equal(look.update(1).pan,0);
});

test('视角平滑在不同帧率下经过相同时间到达同一角度',()=>{
  function sample(hz){
    const {look,send}=prepare();
    send('pointermove',0,0);
    for(let i=0;i<hz/4;i++)look.update(1/hz);
    return look.update(0).pan;
  }
  assert.ok(Math.abs(sample(60)-sample(144))<1e-8);
});
