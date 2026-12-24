import * as T from 'three';
import { glowTexture } from './shapes.js';
import { plazaLighting } from './lighting.js';
import { horizon,highlands } from './horizon.js';
import { railway,exhibits } from './models.js';
import { platform } from './platform.js';
import { pavilion } from './pavilion.js';
import { walkingControls } from './walk.js';
import { worldHUD } from './hud.js';
import { districts } from './districts.js';
import { createExpress } from '../cover/index.js';
import { createMission } from '../missions/index.js';
import { passenger } from './transit.js';
import { ferrisPassenger } from './ferris-ride.js';
import { streets } from './streets.js';
import { starHunt } from './stars.js';
import { createAerial } from './aerial.js';

// 把固定建筑、树木的投影烘焙一次。动态列车、轨道仪和漂浮云不烘焙，避免残影或逐帧重绘阴影。
function plazaShadows(renderer,light){
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  light.castShadow=true;
  const size=matchMedia('(pointer:coarse)').matches?1024:2048;
  light.shadow.mapSize.set(size,size);
  const camera=light.shadow.camera;
  Object.assign(camera,{left:-61,right:61,top:61,bottom:-61,near:.5,far:220});
  light.shadow.bias=-.00025;light.shadow.normalBias=.052;
  light.shadow.intensity=.8;
  camera.updateProjectionMatrix();
}
function createScene(renderer){
  const scene=new T.Scene(),updates=[],texture=glowTexture();
  scene.background=new T.Color(0xffdfbc);
  scene.fog=new T.FogExp2(0xffe5d0,.0074);
  const ambient=new T.HemisphereLight();scene.add(ambient);
  const light=new T.DirectionalLight(0xffdcaa,2.19);
  light.position.set(65,81,-50);scene.add(light);
  plazaShadows(renderer,light);
  const rim=new T.DirectionalLight(0xfff2e3,.59);
  rim.position.set(-8,7,12);scene.add(rim);
  const sky=horizon(scene,updates);highlands(scene,updates);
  const carriage=railway(scene,updates);
  const lamps=platform(scene,texture,updates);exhibits(scene,texture,updates);
  districts(scene,texture,updates);
  const ferrisWheel=streets(scene,updates,lamps);
  pavilion(scene,texture);
  scene.traverse(obj=>{if(obj.isMesh&&obj.material?.isMeshStandardMaterial)obj.receiveShadow=true});
  const setSky=plazaLighting(scene,updates,texture,lamps,sky,ambient,light,rim,renderer);
  return {scene,updates,carriage,ferrisWheel,setSky};
}

// 世界按需创建一次。切换鸟瞰只改镜头，位置、跳跃和场景时间完整保留。
// 三个模式共享同一个 WebGL 上下文，每个模式保留自己的镜头、时钟和交互范围。
window.createEngine=()=>{
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  return {
    cover:()=>createExpress(renderer),
    map:(...args)=>createMap(renderer,...args),
    mission:(...args)=>createMission(renderer,...args)
  };
};
function createMap(renderer,viewport,markers,open,waterSound){
  const canvas=document.createElement('div');
  canvas.className='walk-canvas';
  viewport.append(canvas);
  const camera=new T.PerspectiveCamera(68,1,.075,480);
  const {scene,updates,carriage,ferrisWheel,setSky}=createScene(renderer);
  const rider=passenger(carriage,camera,canvas);
  const collect=starHunt(scene);
  let riding=false,ferrisRiding=false;
  let active=false,flying=false,raf,last=0,clock=0,w=0,h=0;
  const hud=worldHUD(markers,camera,(name,photo)=>{
    if(name==='ferris')setFerrisRide(true);
    else open(name,photo);
  },id=>{visit(id);controls.lock()});
  const controls=walkingControls(camera,canvas,{
    pick:hud.pick, interact:hud.interact, mouseMode:hud.mouseMode, pause:()=>open('pause')
  });
  const ferrisRider=ferrisPassenger(ferrisWheel,camera,canvas,{
    onExit:()=>{if(ferrisRiding)setFerrisRide(false)},
    onCycleSky:()=>{document.querySelector('.skies button:last-child')?.click()}
  });
  const aerial=createAerial(camera,canvas,renderer,{
    onExit:()=>{if(flying){setFlight(false);if(active)controls.lock()}},
    onCycleSky:()=>{document.querySelector('.skies button:last-child')?.click()}
  });
  // 只调整三维渲染分辨率，不缩放页面文字。连续慢帧才降档，避免单次编译着色器造成误判。
  let frames=0,elapsed=0,scale=1,stable=0,framesPerSecond=0;
  function pixelRatio(){
    return Math.min(devicePixelRatio||1,1.65,Math.sqrt(2100000/(w*h)))*scale;
  }
  function adapt(dt){
    if(dt<=0)return;
    frames++;elapsed+=dt;
    if(frames<5||elapsed<1.1)return;
    framesPerSecond=Math.round(frames/elapsed);
    const old=scale;
    if(framesPerSecond<32){
      scale=Math.max(.54,scale*(framesPerSecond<16 ? .73 : .88));stable=0;
    }else if(framesPerSecond>56){
      if(++stable>=5){scale=Math.min(1,scale+.09);stable=0}
    }else stable=0;
    if(old!==scale)renderer.setPixelRatio(pixelRatio());
    frames=elapsed=0;
  }
  function resize(){
    if(!active)return;
    w=viewport.clientWidth;h=viewport.clientHeight;
    if(!w||!h)return;
    // 限制实际绘制像素。高刷新屏依旧逐帧处理输入，避免在鼠标转向上人为限帧。
    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.fov=flying?56:ferrisRiding?(w<h?78:72):riding?71:w<h?77:68;
    camera.near=flying?.4:.075;
    camera.far=flying?520:480;
    camera.updateProjectionMatrix();
    // 航拍与摩天轮高空视角离场景更远，适度降低雾密度以保留完整天际线、浮空花岛与双环列车。
    scene.fog.density=flying ? .0032 : ferrisRiding ? .0046 : riding?.0056:.0074;
  }
  function setFlight(next){
    if(next&&ferrisRiding){ferrisRiding=false;ferrisRider.show(false)}
    flying=next;hud.flight(next);aerial.show(next);controls.enable(active&&!flying&&!riding&&!ferrisRiding);resize();
  }
  function setRide(next){
    if(next&&ferrisRiding){ferrisRiding=false;ferrisRider.show(false)}
    riding=next;rider.show(next);
    setFlight(false);
    if(!next){controls.visit(rider.station);if(active)controls.lock()}
  }
  function setFerrisRide(next){
    if(ferrisRiding===next)return;
    if(next){
      if(riding){riding=false;rider.show(false)}
      if(flying){flying=false;hud.flight(false);aerial.show(false)}
    }
    ferrisRiding=next;
    ferrisRider.show(next);
    controls.enable(active&&!flying&&!riding&&!ferrisRiding);
    if(!next){controls.visit('ferris');if(active)controls.lock()}
    resize();
  }
  function visit(id){
    if(riding){riding=false;rider.show(false)}
    if(ferrisRiding){ferrisRiding=false;ferrisRider.show(false)}
    if(flying)setFlight(false);
    controls.enable(active);
    controls.visit(id);
    resize();
  }
  function frame(time){
    if(!active)return;
    raf=requestAnimationFrame(frame);
    // 单次长掉帧不补算全部运动，避免浏览器切回前台时突然飞出一段路。
    const elapsedSeconds=(time-last)/1000;
    adapt(elapsedSeconds);
    const dt=Math.max(0,Math.min(elapsedSeconds,.24));
    last=time;controls.move(dt);
    // 不再因 prefers-reduced-motion 把场景时钟归零：Windows 关闭“动画效果”就会触发该设置，
    // 之前会让列车、摩天轮整图冻结。减弱动态只保留在镜头晃动、烟花等装饰效果上。
    const step=dt;clock+=step;
    // 第四个参数保留真实帧间隔，供喷泉等需要独立于场景时钟的效果使用。
    for(const update of updates)update(clock,step,camera,dt);
    collect(clock,step,flying||riding||ferrisRiding?null:controls.position);
    if(riding)rider.move(dt);
    if(ferrisRiding)ferrisRider.move(dt);
    if(flying)aerial.update(dt);
    waterSound(flying||riding||ferrisRiding?Infinity:Math.hypot(camera.position.x,camera.position.z));
    renderer.render(scene,camera);
    if(flying)aerial.afterRender();
    if(!riding&&!ferrisRiding)hud.update(w,h);
  }
  function setActive(on){
    if(active===on)return;
    // 暂停、切后台或打开导览时释放触摸捕获，恢复时保留已经转好的方向。
    if(riding)rider.enable(on);
    if(ferrisRiding)ferrisRider.enable(on);
    if(!on)waterSound();
    active=on;controls.enable(on&&!flying&&!riding&&!ferrisRiding);cancelAnimationFrame(raf);
    if(on){
      canvas.append(renderer.domElement);
      // 仅在漫游场景启用 ACES 色调映射，提升灯晕、天空与金属高光质感，切回封面/任务时还原。
      renderer.toneMapping=T.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.06;
      renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
      resize();last=performance.now();raf=requestAnimationFrame(frame);
    }else{
      renderer.toneMapping=T.NoToneMapping;
      renderer.toneMappingExposure=1;
    }
  }
  window.addEventListener('resize',resize);
  return {
    active:setActive,setSky,visit,lock:controls.lock,
    toggleRide(){setRide(!riding)},
    toggleFly(){if(riding){riding=false;rider.show(false)}if(ferrisRiding){ferrisRiding=false;ferrisRider.show(false)}setFlight(!flying);if(!flying)controls.lock()},
    get fps(){return framesPerSecond},
    setGain:controls.setGain,get gain(){return controls.gain}
  };
}
