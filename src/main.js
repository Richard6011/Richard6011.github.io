import './styles/home.css';
import './styles/scene.css';
import './styles/panels.css';
import './styles/mission.css';
import './styles/gallery.css';
import './styles/landing.css';
import {icon,drawIcons} from './icons.js';
import {soundscape} from './media.js';
import {places} from './data.js';
import {createPanels} from './panels.js';
import {createSkyController,panoramas} from './cover/sky.js';
import {paintNight,paintDome} from './cover/sky-jobs.js';
import {initLanding} from './landing.js';

const $=selector=>document.querySelector(selector);
const viewport=$('#viewport'), stage=$('#mission');
drawIcons();
const waterSound=soundscape($('#audio'));
// 默认从星夜环线（索引 2）开场，与下方深海蓝滚动叙事区色调自然衔接。
let engine,world,express,mission,landing,noticeTimer,sky=2,wasAtHome=true,savedScrollY=0;
const walking=()=>!viewport.hidden;
const panels=createPanels({
  sync,goTo:enter,home:()=>home(true),project,
  fly:async()=>{if(!walking())await enter('hub');world?.toggleFly()},
  fps:()=>world?.fps,
  getGain:()=>world?.gain??1,
  setGain:value=>world?.setGain(value)
});

// 场景与顶层面板互斥。先停用旧场景，保留漫游位置；进入三维世界或赛场时记录并锁死页面滚动，退出时恢复原阅读位置。
function sync(resume=false){
  const visible=!document.hidden&&!panels.isOpen();
  const inMap=walking()&&!mission, atHome=!walking()&&!mission;
  if(wasAtHome&&!atHome)savedScrollY=window.scrollY;
  document.documentElement.classList.toggle('in-scene',!atHome);
  $('#cover').hidden=$('header').hidden=!atHome;
  $('#hud').hidden=!inMap;stage.hidden=!mission;
  if(!wasAtHome&&atHome&&savedScrollY)window.scrollTo({top:savedScrollY,behavior:'instant'});
  wasAtHome=atHome;
  const heroActive=visible&&atHome&&(landing?.isHeroVisible()??true);
  express?.active(heroActive);
  skyView.active(heroActive);
  world?.active(visible&&inMap);
  mission?.active(visible);
  if(atHome)landing?.syncScroll();
  if(resume&&inMap&&visible)world.lock();
}
function announce(text,delay=3200){
  clearTimeout(noticeTimer);
  $('#notice').hidden=!text;$('#notice').textContent=text;
  if(text&&delay)noticeTimer=setTimeout(()=>announce(''),delay);
}

// 保留传统脚本入口，让解压后直接用 file:// 打开也能体验三维项目。
const ready=new Promise(resolve=>{
  const script=document.createElement('script');
  // 与预加载共用带版本的地址，避免新版主页配到上一次发布的三维场景。
  script.src=$('#world-preload').href;
  script.onload=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
    // 先让标题和按钮完成一次绘制，避免 WebGL 初始化阻塞首屏文字。
    try{engine=window.createEngine(paintDome);express=engine.cover();express.setSky(sky);sync()}
    catch(error){console.warn('三维预览不可用',error)}
    resolve();
  }));
  script.onerror=()=>resolve();
  document.head.append(script);
});

const skyView=createSkyController($('#weather'),paintNight);
function changeSky(step=0){
  sky=(sky+step+panoramas.length)%panoramas.length;
  $('#sky-name').textContent=panoramas[sky].name;
  $('#sky-index').textContent='0'+(sky+1)+' / 03';
  document.documentElement.dataset.scene=['sky','sunset','night'][sky];
  skyView.setSky(sky);
  express?.setSky(sky);
  world?.setSky(sky);
}
changeSky();
window.addEventListener('resize',()=>skyView.resize());
// 首屏下方长内容挂载后可能出现滚动条，监听画布容器尺寸变化确保 #weather 与实际可视宽度 1:1 对齐。
if(typeof ResizeObserver!=='undefined'){
  let lastW=0,lastH=0;
  new ResizeObserver(()=>{
    const el=$('#weather');
    if(!el||!el.clientWidth||!el.clientHeight)return;
    if(el.clientWidth===lastW&&el.clientHeight===lastH)return;
    lastW=el.clientWidth;lastH=el.clientHeight;
    skyView.resize();
  }).observe($('#hero'));
}
document.querySelectorAll('.skies button').forEach((b,i)=>b.onclick=()=>changeSky(i?1:-1));

function closeProject(){
  mission?.dispose();mission=null;
  stage.replaceChildren();sync(true);
}
async function project(id='aic'){
  if(!engine)await ready;
  if(!engine)return panels.open(id);
  mission?.dispose();mission=null;
  try{
    mission=engine.mission(stage,id,{exit:closeProject,switchTo:project,archive:()=>panels.open(id)});
    sync();announce('');
  }catch(error){
    console.error(error);closeProject();panels.open(id);
  }
}
async function enter(id='hub',ride=false){
  if(!engine){announce('正在准备列车…',0);await ready}
  if(!engine&&id==='gallery'){announce('');return panels.open('gallery')}
  if(!engine)return announce('请开启 WebGL 2 体验漫游。项目档案仍可直接打开。',5500);
  try{
    if(!world)world=engine.map(viewport,$('#markers'),(name,photo)=>{
      if(places.some(p=>p.id===name))project(name);
      else panels.open(name,photo);
    },waterSound);
    world.setSky(sky);
    viewport.hidden=false;
    world.visit(id);sync(!ride);
    if(ride)world.toggleRide();
    announce('');
  }catch(error){console.error(error);home();announce('漫游场景加载失败，请刷新重试。')}
}
function home(top=false){
  if(top)savedScrollY=0;
  viewport.hidden=true;announce('');sync();
  if(top)window.scrollTo({top:0,behavior:'smooth'});
}
function toggleMenu(open){
  $('nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu').setAttribute('aria-label',open?'关闭菜单':'打开菜单');
  $('#menu').innerHTML=icon(open?'close':'menu');
}
$('#brand').onclick=()=>home(true);
$('#enter').onclick=()=>enter();
$('#board').onclick=()=>enter('hub',true);
$('#train-hit').onclick=()=>enter('hub',true);
ready.then(()=>{
  $('#train-hit').hidden=!express;
  if(express)return;
  // 显卡或浏览器关闭 WebGL 时保留滚动履历和项目档案，避免访客把静止远景误当成完整首页。
  $('#board').hidden=true;
  $('.hero p').innerHTML='我是 <strong>Levi</strong>，主要做机器人视觉，也写上位机和嵌入式。<br>三维漫游需要 WebGL 2，页面下方可直接看项目与技术栈。';
  document.querySelectorAll('[data-action="projects"]').forEach(b=>b.innerHTML=icon('cube')+'项目档案');
});
$('#menu').onclick=()=>toggleMenu(!$('nav').classList.contains('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('click',ev=>{
  if(!ev.composedPath().includes($('#menu')) && $('nav').classList.contains('open'))toggleMenu(false);
});
document.querySelectorAll('[data-action]').forEach(btn=>btn.onclick=()=>{
  toggleMenu(false);
  const action=btn.dataset.action;
  if(action==='home')home(true);
  else if(action==='projects')project();
  else panels.open(action);
});
landing=initLanding({
  root:$('#landing-sections'),
  header:$('header'),
  progress:$('#scroll-progress'),
  enter,
  project,
  openPanel:panels.open,
  onHeroChange:()=>sync()
});
$('#fly').onclick=()=>world.toggleFly();
$('#ride').onclick=()=>world.toggleRide();
document.addEventListener('visibilitychange',()=>sync());
document.addEventListener('keydown',e=>{
  if(panels.isOpen()||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='KeyN'&&walking()&&!mission){changeSky(1);announce(panoramas[sky].name,1400);return}
  if(e.code==='KeyU'){$('#audio').click();announce($('#audio').ariaPressed==='true'?'环境音已开启':'环境音已关闭',1400);return}
  if(mission){
    if(e.key==='Escape'){if(!mission.escape())closeProject()}else mission.key(e);
    return;
  }
  if(!walking()){
    if(e.key==='Escape')toggleMenu(false);
    return;
  }
  if(e.key==='Escape'){e.preventDefault();panels.open('pause')}
  else if(e.code==='KeyM')panels.open('map');
  else if(e.code==='KeyF')world.toggleFly();
  else if(e.code==='KeyT')world.toggleRide();
  else if(e.code==='KeyR'&&!$('#hud').classList.contains('flying'))enter('hub');
});
const full=$('#fullscreen');
if(!document.fullscreenEnabled)full.hidden=true;
full.onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{announce('当前窗口无法全屏，可用浏览器全屏功能。')}
};
document.addEventListener('fullscreenchange',()=>{
  full.innerHTML=icon(document.fullscreenElement?'shrink':'expand');
  full.setAttribute('aria-label',full.title=document.fullscreenElement?'退出全屏':'全屏浏览');
});
sync();
const initial=places.find(p=>location.hash==='#'+p.id);
if(initial)project(initial.id);
// 仅开放可以独立浏览的面板，避免从外部链接直接进入暂停等依赖漫游状态的界面。
else if(['#gallery','#about','#awards'].includes(location.hash))panels.open(location.hash.slice(1));
