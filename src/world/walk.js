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
  let player,yaw=0,pitch=.105,targetYaw=0,targetPitch=.105,dx=0,dy=0,sensitivity=1,edge=0;
  let vx=0,vz=0,bobPhase=0,bobWeight=0,dipPos=0,dipVel=0,wasGround=true,prevVy=0;
  let enabled=false,touchLook=null,jumpId=null,locking=false,wasLocked=false,lastMouse=null;
  const locked=()=>document.pointerLockElement===canvas;
  try{sensitivity=T.MathUtils.clamp(Number(localStorage.getItem('levi-look'))||1,.35,2.5)}catch{}
  function setGain(value){
    sensitivity=value;
    try{localStorage.setItem('levi-look',String(value))}catch{}
  }
  function clear(){
    keys.clear();shift=false;touchLook=null;jumpId=null;lastMouse=null;axis.set(0,0);thumb.style.transform='none';
    dx=dy=edge=0;vx=vz=0;bobWeight=bobPhase=dipPos=dipVel=0;
    targetYaw=yaw;targetPitch=pitch;
    if(player){player.buffer=0;wasGround=player.ground;prevVy=player.vy}
  }
  function applyCamera(bobY=0,bobX=0){
    // 横向微摆投影到镜头右轴，保持步态重心与视线方向协调一致。
    const rightX=Math.cos(yaw),rightZ=-Math.sin(yaw);
    camera.position.set(player.x+rightX*bobX,motion.eye+player.y+bobY,player.z+rightZ*bobX);
    camera.rotation.set(pitch,yaw,0,'YXZ');
  }
  function visit(id){
    const site=stations.find(s=>s.id===id)??hub;
    // clear 会清空玩家的跳跃缓冲，第一次加载时也要先创建玩家。
    // 仅在进场和主动回到广场时选取构图，横竖屏切换不传送玩家。
    player=spawn(site,matchMedia('(orientation:portrait)').matches);
    yaw=targetYaw=player.yaw;
    // 广场抬头约 9.5°，让天空有留白，并保留画面下方的前进路线。
    pitch=targetPitch=site===hub ? .166 : site===gallery ? .145 : site===ferris ? .16 : -.02;
    clear();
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
      edge=0;lastMouse=null;
    }finally{locking=false}
  }
  document.addEventListener('pointerlockchange',()=>{
    dx=dy=edge=0;lastMouse=null;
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
    if(!locked()){
      if(e.target?.closest?.('button')||e.target!==canvas){edge=0;lastMouse=null;return}
      // 未锁定时 Windows 高分屏的 movementX 容易跳档，优先用 clientX/Y 差值；无 clientY 的测试事件则回退 movementX/Y。
      if(Number.isFinite(e.clientX)&&Number.isFinite(e.clientY)){
        if(lastMouse){
          const mx=e.clientX-lastMouse.x,my=e.clientY-lastMouse.y;
          if(Math.abs(mx)<260)dx+=mx;
          if(Math.abs(my)<190)dy+=my;
        }
        lastMouse={x:e.clientX,y:e.clientY};
      }else{
        if(Math.abs(e.movementX)<260)dx+=e.movementX;
        if(Math.abs(e.movementY)<190)dy+=e.movementY;
      }
      edge=0;
      // 光标抵达窗口边缘时继续匀速转身，无须拖拽或反复把鼠标挪回中心。
      if(e.clientX<28)edge=1-e.clientX/28;
      else if(e.clientX>innerWidth-28)edge=(innerWidth-e.clientX)/28-1;
      return;
    }
    lastMouse=null;edge=0;
    if(Math.abs(e.movementX)<260)dx+=e.movementX;
    if(Math.abs(e.movementY)<190)dy+=e.movementY;
  });
  canvas.onpointerleave=()=>{edge=0;lastMouse=null};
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
    targetYaw-=a*.005*sensitivity;targetPitch=T.MathUtils.clamp(targetPitch-b*.004*sensitivity,-1.28,1.31);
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
    targetYaw+=dt*(1.7*(has('ArrowLeft')-has('ArrowRight'))+edge*1.88)-rx;
    targetPitch=T.MathUtils.clamp(targetPitch+dt*1.7*(has('ArrowUp')-has('ArrowDown'))-ry,-1.28,1.31);
    // 24 ms 指数平滑：保持第一人称跟手度，同时抹平 125 Hz 鼠标与 144/180 Hz 屏幕间的采样拍频卡顿。
    const lookK=dt<=0?1:1-Math.exp(-dt/.024);
    yaw+=(targetYaw-yaw)*lookK;
    pitch+=(targetPitch-pitch)*lookK;

    const a=has('KeyD')-has('KeyA')+axis.x, b=has('KeyS')-has('KeyW')+axis.y;
    const mag=Math.hypot(a,b), inputScale=mag>1?1/mag:1;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const topSpeed=shift||has('ShiftLeft')||has('ShiftRight')?motion.run:axis.lengthSq()?motion.touch:motion.walk;
    const goalX=(c*a+s*b)*inputScale*topSpeed, goalZ=(c*b-s*a)*inputScale*topSpeed;
    // 地面启停采用 16/18 s⁻¹ 指数加减速（约 0.1 s 过渡），消除 0↔满速硬切的顿挫，同时保持干脆刹车不打滑。
    const rate=!player.ground?7.5:mag>1e-4?16:18;
    const velK=dt<=0?1:1-Math.exp(-dt*rate);
    vx+=(goalX-vx)*velK;
    vz+=(goalZ-vz)*velK;
    if(mag<=1e-4&&vx*vx+vz*vz<1e-4){vx=0;vz=0}

    const speed=Math.hypot(vx,vz);
    const prevX=player.x, prevZ=player.z;
    const travel=advance(player,dt,vx,vz,speed,has('Space')||jumpId!==null);
    // 顶墙受阻时及时泄掉被挡方向的速度，避免松键或转身时残留顶墙粘滞感。
    if(dt>1e-5&&speed>.05&&travel<speed*dt*.88){
      vx=(player.x-prevX)/dt;
      vz=(player.z-prevZ)/dt;
    }

    // 临界阻尼落地缓冲（ω=18）+ 对称步频微摆，避免停步、起跳和落地时镜头突兀跳变。
    if(player.ground&&!wasGround&&prevVy<-1.5&&!reduced.matches){
      dipVel-=T.MathUtils.clamp(-prevVy*.14,.22,1.15);
    }
    wasGround=player.ground;
    prevVy=player.vy;

    if(reduced.matches){
      dipPos=dipVel=bobWeight=bobPhase=0;
    }else{
      if(dt>0&&(Math.abs(dipPos)>1e-5||Math.abs(dipVel)>1e-5)){
        const w=18,e=Math.exp(-w*dt);
        const nextPos=(dipPos+(dipVel+w*dipPos)*dt)*e;
        dipVel=(dipVel-w*(dipVel+w*dipPos)*dt)*e;
        dipPos=nextPos;
      }else{
        dipPos=dipVel=0;
      }
      const actualSpeed=dt>1e-5?travel/dt:0;
      const targetBob=player.ground&&actualSpeed>.25?T.MathUtils.clamp(actualSpeed/motion.walk,0,1.22):0;
      const bobK=dt<=0?1:1-Math.exp(-dt*10);
      bobWeight+=(targetBob-bobWeight)*bobK;
      if(bobWeight<.005&&targetBob===0){
        bobWeight=0;bobPhase=0;
      }else if(player.ground&&actualSpeed>.05){
        // 步频随速度平方根增长：步行约 1.75 步/秒，奔跑约 2.35 步/秒，双步对称起伏且不急促晃眼。
        bobPhase+=Math.sqrt(actualSpeed/motion.walk)*1.75*Math.PI*dt;
      }
    }
    const bobY=(1-Math.cos(bobPhase*2))*.0085*bobWeight+dipPos;
    const bobX=Math.sin(bobPhase)*.006*bobWeight;
    applyCamera(bobY,bobX);
  }
  function enable(next){
    enabled=next;clear();
    if(next)events.mouseMode(locked());
    if(!next)unlock();else applyCamera();
  }
  return {move,visit,enable,lock,setGain,get gain(){return sensitivity},get position(){return player}};
}
