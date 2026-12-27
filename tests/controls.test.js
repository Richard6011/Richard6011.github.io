import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {walkingControls} from '../src/world/walk.js';

// 只模拟控制器依赖的 DOM 事件。实际浏览器是否授予 Pointer Lock 仍由真机测试确认。
function prepare(request){
  const pad={querySelector:()=>({style:{}})};
  const target=new EventTarget();
  globalThis.window=new EventTarget();
  globalThis.document=Object.assign(new EventTarget(),{querySelector:()=>pad,pointerLockElement:null});
  globalThis.innerWidth=1200;
  globalThis.matchMedia=()=>({matches:false});
  const camera=new PerspectiveCamera(),modes=[];
  let pauses=0;
  const change=el=>{
    document.pointerLockElement=el;
    document.dispatchEvent(new Event('pointerlockchange'));
  };
  target.focus=()=>{};
  target.requestPointerLock=option=>request(option,()=>change(target));
  document.exitPointerLock=()=>change(null);
  const controls=walkingControls(camera,target,{
    interact:()=>{},pick:()=>false,mouseMode:locked=>modes.push(locked),pause:()=>pauses++
  });
  controls.enable(true);
  const key=(code,shiftKey=false)=>window.dispatchEvent(Object.assign(new Event('keydown'),{code,shiftKey}));
  const keyUp=(code,shiftKey=false)=>window.dispatchEvent(Object.assign(new Event('keyup'),{code,shiftKey}));
  const moveMouse=()=>{
    const event=Object.assign(new Event('mousemove'),{movementX:18,movementY:9,clientX:436,buttons:0});
    Object.defineProperty(event,'target',{value:target});
    document.dispatchEvent(event);controls.move(1/60);
  };
  return {controls,camera,modes,key,keyUp,moveMouse,get pauses(){return pauses}};
}

test('首次创建控制器，锁定后无按键转向；主动暂停不会重复弹窗',async()=>{
  const input=prepare((option,accept)=>accept());
  const {controls,camera,modes,key,keyUp,moveMouse}=input;
  await controls.lock();assert.equal(modes.at(-1),true);
  const start=camera.rotation.y;
  moveMouse();assert.ok(camera.rotation.y<start);
  // Shift + W 经平滑加速后达到奔跑速度（> 0.80 m / 0.1s），空格正常起跳
  key('KeyW',true);
  for(let i=0;i<18;i++)controls.move(1/60);
  const {x,z}=controls.position;
  key('Space',true);
  controls.move(.1);
  assert.ok(Math.hypot(camera.position.x-x,camera.position.z-z)>.8);
  assert.ok(controls.position.y>0);
  keyUp('KeyW',false);keyUp('Space',false);
  controls.enable(false);
  assert.equal(modes.at(-1),false);
  assert.equal(input.pauses,0);
  controls.enable(true);
  await controls.lock();document.exitPointerLock();
  assert.equal(input.pauses,1);
});

test('步行启停平滑过渡且松键时镜头高度不突跳',async()=>{
  const input=prepare((option,accept)=>accept());
  const {controls,camera,key,keyUp}=input;
  await controls.lock();
  key('KeyW',false);
  const stepDist=[];
  let prevX=controls.position.x,prevZ=controls.position.z;
  for(let i=0;i<30;i++){
    controls.move(1/60);
    stepDist.push(Math.hypot(controls.position.x-prevX,controls.position.z-prevZ));
    prevX=controls.position.x;prevZ=controls.position.z;
  }
  // 首帧平滑起步而非瞬间拉满，随后逐步逼近常规步速
  assert.ok(stepDist[0]<stepDist[15]*0.6);
  assert.ok(stepDist.at(-1)*60>4.4);
  const yBeforeStop=camera.position.y;
  keyUp('KeyW',false);
  controls.move(1/60);
  // 松键首帧速度缓慢收敛、步态微摆平滑回落，不会出现几厘米垂直跳变
  assert.ok(Math.abs(camera.position.y-yBeforeStop)<.006);
  for(let i=0;i<35;i++)controls.move(1/60);
  const stopX=controls.position.x,stopZ=controls.position.z;
  controls.move(1/60);
  assert.ok(Math.hypot(controls.position.x-stopX,controls.position.z-stopZ)<1e-4);
});
test('浏览器不支持原始鼠标增量时改用普通锁定',async()=>{
  const input=prepare((option,accept)=>{
    if(option)throw new DOMException('普通模式','NotSupportedError');
    accept();
  });
  await input.controls.lock();
  assert.equal(input.modes.at(-1),true);
});
test('窗口未获锁定也能直接转头；开面板后不再改变视角',async()=>{
  const input=prepare(()=>{throw new DOMException('测试用例','WrongDocumentError')});
  await input.controls.lock();
  assert.equal(input.modes.at(-1),false);
  const before=input.camera.rotation.y;
  input.moveMouse();
  const changed=input.camera.rotation.y;
  assert.ok(changed<before);
  input.controls.enable(false);input.moveMouse();
  assert.equal(input.camera.rotation.y,changed);
});
