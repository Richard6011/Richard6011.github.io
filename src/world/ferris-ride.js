import * as T from 'three';
import {ferrisLayout} from './ferris-layout.js';
import {createFreeLook} from './free-look.js';

// 登舱默认面向星轨广场全景，水平支持 360° 自由环顾，俯仰限制在舒适观景范围内。
export const FERRIS_DEFAULT_YAW=Math.PI-ferrisLayout.angle;
export const FERRIS_DEFAULT_PITCH=-.14;
const MIN_PITCH=-1.18,MAX_PITCH=.92;

// 纯状态视角控制器：桌面端直接移动鼠标即可 360° 环顾（无需长按左键），触屏保留单指拖动。
export function ferrisLook(canvas,options={}){
  return createFreeLook(canvas,{
    yaw:FERRIS_DEFAULT_YAW,
    pitch:FERRIS_DEFAULT_PITCH,
    minPitch:MIN_PITCH,
    maxPitch:MAX_PITCH,
    mouseYaw:.0028,
    mousePitch:.0022,
    touchYaw:.0052,
    touchPitch:.0043,
    smooth:.065,
    ...options
  });
}

export function ferrisPassenger(ferrisWheel,camera,canvas,{onExit,onCycleSky,getGain}){
  const hud=document.querySelector('#hud');
  const label=document.querySelector('#location-name');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const overlay=document.createElement('div');
  overlay.className='ferris-ui';
  overlay.hidden=true;
  overlay.innerHTML=`
    <div class="ferris-bar">
      <button type="button" class="glass ferris-exit"><kbd>E</kbd> 下摩天轮</button>
      <button type="button" class="glass ferris-sky">换时段</button>
    </div>
    <div class="ferris-subhint">移动鼠标环顾全景 · WASD / 方向键转向 · N 换时段 · E 下摩天轮</div>`;
  hud.append(overlay);
  overlay.querySelector('.ferris-exit').onclick=()=>onExit();
  overlay.querySelector('.ferris-sky').onclick=()=>onCycleSky?.();

  const look=ferrisLook(canvas,{getGain});
  const keys=new Set();
  const startPos=new T.Vector3(),goalPos=new T.Vector3();
  let active=false,enabled=false,carIndex=0,blend=1;

  function onKeyDown(e){
    if(!active||!enabled||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
    const code=e.code;
    if(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(code)){
      keys.add(code);e.preventDefault();return;
    }
    if(e.repeat)return;
    if(code==='KeyE'||code==='Enter'){e.preventDefault();e.stopImmediatePropagation();onExit()}
  }
  function onKeyUp(e){keys.delete(e.code)}
  window.addEventListener('keydown',onKeyDown,true);
  window.addEventListener('keyup',onKeyUp);
  window.addEventListener('blur',()=>keys.clear());

  return {
    enable(on){
      enabled=on;
      if(!on)keys.clear();
      look.enable(active&&on);
    },
    show(on){
      active=on;enabled=on;keys.clear();
      overlay.hidden=!on;
      hud.classList.toggle('riding',on);
      hud.classList.toggle('ferris-riding',on);
      look.enable(on);
      if(on){
        carIndex=ferrisWheel.pickCar();
        startPos.copy(camera.position);
        blend=reduced.matches?1:0;
        look.reset();
      }
    },
    move(dt){
      if(!active)return;
      const yawDir=(keys.has('KeyA')||keys.has('ArrowLeft')?1:0)-(keys.has('KeyD')||keys.has('ArrowRight')?1:0);
      const pitchDir=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0);
      if(yawDir||pitchDir)look.turn(yawDir*dt*1.55,pitchDir*dt*1.15);
      const {yaw,pitch}=look.update(dt);
      const eye=ferrisWheel.eyeWorld(carIndex);
      goalPos.set(eye.x,eye.y,eye.z);
      if(blend<1){
        blend=Math.min(1,blend+dt/.55);
        const ease=1-(1-blend)**3;
        camera.position.lerpVectors(startPos,goalPos,ease);
      }else{
        camera.position.copy(goalPos);
      }
      camera.rotation.set(pitch,yaw,0,'YXZ');
      const alt=Math.max(0,eye.y).toFixed(1);
      const title=`摩天轮 · ${alt} m`;
      if(label.textContent!==title)label.textContent=title;
    }
  };
}
