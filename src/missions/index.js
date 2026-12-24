import * as T from 'three';
import {places} from '../data.js';
import {hardware} from './hardware.js';
import {icon} from '../icons.js';
import {community} from './aic.js';
import {balance} from './h.js';
import {recon} from './recon.js';
import {capture} from './capture.js';
import {computePixelRatio} from '../world/resolution.js';

const factories={aic:community,ball:balance,robo:recon,ws63:capture};
const vehicleViews=['旁观','车载','俯视','部件'];
const views={aic:vehicleViews,ball:vehicleViews,robo:vehicleViews,ws63:['全身','近景','俯视']};

// 场景退出时回收 GPU 资源，不能只调用 scene.clear()，实例矩阵、文字纹理也占用显存。
function release(scene){
  const items=new Set();
  scene.traverse(obj=>{
    if(obj.isInstancedMesh||obj.isLight&&obj.dispose)items.add(obj);
    if(obj.geometry)items.add(obj.geometry);
    for(const mat of [obj.material].flat()){
      if(!mat)continue;
      if(mat.map)items.add(mat.map);
      items.add(mat);
    }
  });
  for(const item of items)item.dispose();
  scene.clear();
}

// 每个实验只提供模型、任务逻辑和面板。视角、暂停、指针捕获及渲染生命周期由这里统一管理。
export function createMission(renderer,root,id,{exit,switchTo,archive}){
  root.innerHTML=`<div class="mission-bar">
    <button class="exit" aria-label="退出体验">${icon('back')} <span>返回</span></button>
    <div class="subjects">${places.map(p=>`<button data-place="${p.id}" aria-pressed="${p.id===id}">${p.short}</button>`).join('')}</div>
    <button class="archive" aria-label="技术档案">${icon('cube')} <span>技术档案</span></button>
    </div><div class="mission-body">
      <div class="arena">
        <div class="screen" tabindex="0" aria-label="拖动旋转场地，滚轮缩放"></div>
        <div class="switches">${views[id].map((name,i)=>`<button data-view="${i}">${name}</button>`).join('')}</div>
        <div class="scene-tag"></div><div class="hud-note"></div>
        <div class="transport">
          <button class="run"></button><button class="reset" aria-label="重新开始">重置</button>
          <div class="local-controls"></div>
        </div>
      </div>
      <aside class="instruments"></aside>
    </div>`;
  root.dataset.place=id;
  const $=selector=>root.querySelector(selector);
  const screen=$('.screen'),run=$('.run'),aside=$('aside');
  $('.exit').onclick=exit;$('.archive').onclick=archive;
  root.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>{if(b.dataset.place!==id)switchTo(b.dataset.place)});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.006,140);
  const abort=new AbortController();
  let active=false,raf,last=0,view=0,playing=false,drag,dirty=true,zoom=1,theta=0,phi=0;
  function play(on){
    playing=on;
    const label=on?'暂停':task?.ended?.()?'再来一次':task?.startLabel||'开始';
    run.innerHTML=icon(on?'pause':'play')+label;run.setAttribute('aria-label',label);
    dirty=true;
  }
  function setView(next){
    tools?.change(next);
    view=next;theta=phi=0;zoom=1;dirty=true;
    root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.view===view)));
    $('.arena').dataset.view=view;
  }
  let task;
  task=factories[id]({scene,root,$,aside,play,setView,redraw:()=>dirty=true,
    get running(){return playing},get view(){return view},signal:abort.signal});
  const tools=task.vehicle&&hardware({aside,$,redraw:()=>dirty=true},id,task.vehicle);
  const toggle=()=>{
    if(task.ended?.())task.reset();
    play(!playing);
  };
  run.onclick=toggle;
  $('.reset').onclick=()=>{task.reset();setView(0);play(false)};
  root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(+b.dataset.view));
  setView(0);play(!!task.auto);
  screen.onpointerdown=e=>{
    screen.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,travel:0};
  };
  screen.onpointermove=e=>{
    if(!drag||!screen.hasPointerCapture(e.pointerId))return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    drag.travel+=Math.hypot(dx,dy);drag.x=e.clientX;drag.y=e.clientY;
    if(view===2&&drag.travel>5)setView(0);
    theta-=dx*.008;phi=T.MathUtils.clamp(phi+dy*.006,-1.23,1.1);dirty=true;
  };
  screen.onpointerup=e=>{
    if(drag&&view!==3&&drag.travel<6&&task.pick){
      const r=screen.getBoundingClientRect();
      const ray=new T.Raycaster();
      ray.setFromCamera({x:(e.clientX-r.left)*2/r.width-1,y:1-(e.clientY-r.top)*2/r.height},camera);
      task.pick(ray);dirty=true;
    }
    drag=null;
  };
  screen.onlostpointercapture=()=>drag=null;
  screen.onwheel=e=>{
    e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(e.deltaY*.001),.38,1.65);dirty=true;
  };
  function resize(){
    if(!active)return;
    const w=screen.clientWidth,h=screen.clientHeight;
    if(!w||!h)return;
    renderer.setPixelRatio(computePixelRatio(w,h));
    renderer.setSize(w,h,false);camera.aspect=w/h;dirty=true;
  }
  const observer=new ResizeObserver(resize);observer.observe(screen);
  const center=new T.Vector3();
  function aim(){
    const {focus=[0,0,0],distance,yaw=0,pitch=.77,eye,look,fov=42}=view===3?tools.shot(camera.aspect):task.shot(view,camera.aspect);
    camera.fov=eye?Math.min(126,fov*zoom):fov;camera.updateProjectionMatrix();
    // 车载镜头取自机器人局部坐标。拖动仅调整观察方向，不改变自动巡检的航向。
    if(eye){
      camera.position.copy(eye);camera.lookAt(look);
      camera.rotateY(theta);camera.rotateX(-phi);
    }else{
      center.set(...focus);
      const a=view===2?.00001:Math.PI/2-T.MathUtils.clamp(pitch+phi,.072,1.55);
      camera.position.setFromSphericalCoords(distance*zoom,a,view===2?0:yaw+theta).add(center);
      camera.lookAt(center);
    }
  }
  function frame(now){
    if(!active)return;
    raf=requestAnimationFrame(frame);
    // 首帧的 RAF 时间戳可能早于按钮事件中的 performance.now()，防止访问负帧号。
    const dt=Math.max(0,Math.min(.22,(now-last)*.001));last=now;
    // 面板扫描动画可单独重放，暂停底盘后仍能逐层看图；静止时跳过 WebGL 绘制。
    if(!playing&&!dirty){task.idle?.(dt);return}
    if(task.update(playing?dt:0,dt)||dirty||playing){
      aim();renderer.render(scene,camera);task.overlay?.(camera);if(view===3)tools.overlay(camera);dirty=false;
    }
  }
  function enable(on){
    if(on===active)return;
    active=on;cancelAnimationFrame(raf);
    if(on){
      screen.append(renderer.domElement);
      renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
      last=performance.now();resize();raf=requestAnimationFrame(frame);
    }
  }
  return {
    active:enable,
    escape(){
      if(!root.classList.contains('expanded'))return false;
      $('.enlarge').click();return true;
    },
    key(e){
      if(root.classList.contains('expanded'))return;
      if(e.code==='KeyV')setView((view+1)%views[id].length);
      if(e.code==='Space'&&!e.target.closest('button,input,select')){e.preventDefault();toggle()}
    },
    dispose(){
      enable(false);abort.abort();observer.disconnect();task.dispose?.();release(scene);
      renderer.renderLists.dispose();root.replaceChildren();root.classList.remove('expanded');
    }
  };
}

