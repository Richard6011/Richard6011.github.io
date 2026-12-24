import * as T from 'three';
import {stations,hub,gallery,ferris} from '../data.js';
import {advance,motion,queueJump,spawn,lookAngle} from './physics.js';

const movementCodes=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','Space']);

// 鼠标锁定只用于步行。退出锁定、开地图、技术面板和浏览器失焦都清空按键，避免恢复时继续前冲。
export function walkingControls(camera,canvas,events){
  const keys=new Set(), axis=new T.Vector2();
  canvas.tabIndex=-1;
  let shift=false;
  const pad=document.querySelector('#joystick'),thumb=pad.querySelector('i'),jump=document.querySelector('#jump');
  const coarse=matchMedia('(pointer:coarse) and (hover:none)');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let player,yaw=0,pitch=.105,dx=0,dy=0,sensitivity=1,edge=0;
  let enabled=false,touchLook=null,jumpId=null,locking=false,wasLocked=false;
  const locked=()=>document.pointerLockElement===canvas;
  try{sensitivity=T.MathUtils.clamp(Number(localStorage.getItem('levi-look'))||1,.35,2.5)}catch{}
  function setGain(value){
    sensitivity=value;
    try{localStorage.setItem('levi-look',String(value))}catch{}
  }
  function clear(){
    keys.clear();shift=false;touchLook=null;jumpId=null;axis.set(0,0);thumb.style.transform='none';
    dx=dy=edge=0;player.buffer=0;
  }
  function applyCamera(bob=0){
    camera.position.set(player.x,motion.eye+player.y+bob,player.z);
    camera.rotation.set(pitch,yaw,0,'YXZ');
  }
  function visit(id){
    const site=stations.find(s=>s.id===id)??hub;
    // clear 会清空玩家的跳跃缓冲，第一次加载时也要先创建玩家。
    player=spawn(site);clear();yaw=player.yaw;
    pitch=site===hub ? .075 : site===gallery ? .145 : site===ferris ? .16 : -.02;
    applyCamera();
  }
  visit('hub');

  function unlock(){
    wasLocked=false;events.mouseMode(false);
    if(locked())document.exitPointerLock();
  }
  async function lock(){
    if(!enabled||locked()||locking||coarse.matches||!canvas.requestPointerLock)return;
    // 按下开始/继续后原按钮会隐藏。把焦点交给画布，避免 Space 触发上一次的按钮。
    canvas.focus({preventScroll:true});
    locking=true;
    try{
      // 支持原始位移时不叠加系统加速。不支持此参数才回退到普通锁定。
      try{await canvas.requestPointerLock({unadjustedMovement:true})}
      catch(error){
        if(!['NotSupportedError','TypeError'].includes(error.name))throw error;
        await canvas.requestPointerLock();
      }
    }catch(error){
      console.info(`浏览器未启用鼠标锁定，已切换为自由转向（${error.name} · ${error.message}）`);
      // 内嵌预览或退出锁定后的冷却期可能拒绝请求，此时普通鼠标移动仍能转向。
      edge=0;
    }finally{locking=false}
  }
  document.addEventListener('pointerlockchange',()=>{
    dx=dy=edge=0;
    if(locked()){
      if(!enabled)unlock();else {wasLocked=true;events.mouseMode(true)}
    }else if(wasLocked){
      wasLocked=false;events.mouseMode(false);
      if(enabled)events.pause();
    }
  });
  window.addEventListener('blur',()=>{clear();if(enabled)events.pause()});
  window.addEventListener('keydown',e=>{
    if(!enabled||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.code==='KeyE'||e.code==='Enter'){
      e.preventDefault();if(!e.repeat)events.interact();return;
    }
    if(!movementCodes.has(e.code))return;
    e.preventDefault();keys.add(e.code);
    // 用户可能先按 Shift 再点进场景。此时由移动键自带的修饰键状态补全意图。
    shift=e.shiftKey;
    if(e.code==='Space'&&!e.repeat)queueJump(player);
  });
  window.addEventListener('keyup',e=>{keys.delete(e.code);shift=e.shiftKey});

  // 单用 mousemove，避免浏览器同时派发 pointermove 时同一段移动被重复累加。
  document.addEventListener('mousemove',e=>{
    if(!enabled||touchLook||coarse.matches)return;
    if(!locked()&&e.target!==canvas){edge=0;return}
    if(Math.abs(e.movementX)<260)dx+=e.movementX;
    if(Math.abs(e.movementY)<190)dy+=e.movementY;
    edge=0;
    if(!locked()){
      // 光标抵达窗口边缘时继续匀速转身，无须拖拽或反复把鼠标挪回中心。
      if(e.clientX<28)edge=1-e.clientX/28;
      else if(e.clientX>innerWidth-28)edge=(innerWidth-e.clientX)/28-1;
    }
  });
  canvas.onpointerleave=()=>edge=0;
  canvas.onpointerdown=e=>{
    if(!enabled)return;
    if(e.pointerType==='mouse'){
      if(e.button!==0)return;
      if(locked())events.interact();
      else if(!events.pick(e.clientX,e.clientY))lock();
      return;
    }
    if(touchLook)return;
    canvas.setPointerCapture(e.pointerId);
    touchLook={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0};
  };
  canvas.onpointermove=e=>{
    if(touchLook?.id!==e.pointerId)return;
    const touch=touchLook,a=e.clientX-touch.x,b=e.clientY-touch.y;
    touch.x=e.clientX;touch.y=e.clientY;touch.travel+=Math.hypot(a,b);
    yaw-=a*.005*sensitivity;pitch=T.MathUtils.clamp(pitch-b*.004*sensitivity,-1.28,1.31);
  };
  canvas.onpointerup=e=>{
    if(touchLook?.id===e.pointerId&&touchLook.travel<6)events.pick(e.clientX,e.clientY);
  };
  canvas.onlostpointercapture=()=>touchLook=null;
  function joystick(e){
    const box=pad.getBoundingClientRect();
    axis.set((e.clientX-box.left-box.width/2)/34,(e.clientY-box.top-box.height/2)/34).clampLength(0,1);
    thumb.style.transform=`translate(${axis.x*29}px,${axis.y*29}px)`;
  }
  pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);joystick(e)};
  pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))joystick(e)};
  pad.onlostpointercapture=()=>{axis.set(0,0);thumb.style.transform='none'};
  jump.onpointerdown=e=>{e.preventDefault();jump.setPointerCapture(e.pointerId);jumpId=e.pointerId;queueJump(player)};
  jump.onlostpointercapture=()=>jumpId=null;

  const has=code=>Number(keys.has(code));
  function move(dt){
    if(!enabled)return;
    const [rx,ry]=lookAngle(dx,dy,sensitivity,dt);dx=dy=0;
    yaw+=dt*(1.7*(has('ArrowLeft')-has('ArrowRight'))+edge*1.88)-rx;
    pitch=T.MathUtils.clamp(pitch+dt*1.7*(has('ArrowUp')-has('ArrowDown'))-ry,-1.28,1.31);
    const a=has('KeyD')-has('KeyA')+axis.x, b=has('KeyS')-has('KeyW')+axis.y;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const speed=shift||has('ShiftLeft')||has('ShiftRight')?motion.run:axis.lengthSq()?motion.touch:motion.walk;
    const travel=advance(player,dt,c*a+s*b,c*b-s*a,speed,has('Space')||jumpId!==null);
    const bob=travel&&player.ground&&!reduced.matches?Math.sin(player.stride)*.028:0;
    applyCamera(bob);
  }
  function enable(next){
    enabled=next;clear();
    if(next)events.mouseMode(locked());
    if(!next)unlock();else applyCamera();
  }
  return {move,visit,enable,lock,setGain,get gain(){return sensitivity},get position(){return player}};
}
