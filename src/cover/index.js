import * as T from 'three';
import {train,viaduct} from './train.js';
import {coverCamera,shots} from './camera.js';
import {panoramas} from './sky.js';
import {Shapes,glow,glowTexture} from '../world/shapes.js';
import {resizeBuffer,createResolutionScaler} from '../world/resolution.js';

// 伸展、收拢翅膀时绕肩部旋转。用不同的振翅周期打散小群飞鸟的节奏。
function gulls(scene){
  const flock=[];
  for(let i=0;i<7;i++){
    const bird=new T.Group();scene.add(bird);
    const wings=[-1,1].map(k=>{
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute([
        0,0,0, .53*k,.22,-.04, .95*k,.04,.1,
        0,0,.24, .53*k,.22,-.04, 0,0,0,
        .53*k,.22,-.04, .95*k,.04,.1, .49*k,.15,.18
      ],3));
      const wing=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x184264,side:T.DoubleSide}));
      bird.add(wing);return wing;
    });
    flock.push({bird,wings});
  }
  return t=>flock.forEach(({bird,wings},i)=>{
    bird.position.set(-23+i*1.64+Math.sin(.16*t)*5,6.92+i%3+.43*i+.55*Math.cos(.62*t+i),-9-1.7*i);
    bird.scale.setScalar(.42+i%3*.18);bird.rotation.y=.9;
    wings.forEach((w,k)=>w.rotation.z=(k?1:-1)*(.15+Math.sin(4*t+i*5)*.38));
  });
}

// 逐层搭出海上灯塔。运动比近处桥面慢，用户转动视角时可感知车与岛的距离。
function beacon(scene){
  const s=new Shapes(scene);
  s.rock(0x476c80,0,-4,0,6,4,5);
  s.tube(0x454c74,0,-.27,0,4.7,.54);
  for(let i=0;i<5;i++)s.tube(i%2?0xe04125:0xfff0c9,0,.83+i*1.57,0,1.58-.132*i,1.61);
  s.tube(0x1c465b,0,7.94,0,1.35,.26);
  s.tube(0xffcf61,0,8.73,0,.89,1.49,null,true);
  s.cone(0xd83a28,0,9.99,0,1.28,1.22);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    s.tube(0x143e57,Math.cos(a)*.93,8.74,Math.sin(a)*.93,.058,1.54);
    if(i%3){
      const x=Math.sin(a)*3.52,z=Math.cos(a)*3.52;
      s.cone(0x263c63,x,1,z,.78,2.37);s.cone(0x435989,x,1.88,z,.67,1.9);
    }
  }
  s.tube(0x203848,0,10.81,0,.063,1.3);
  s.box(0xf9552e,.64,11,0,1.29,.58,.04);
  s.finish();
  const halo=glowTexture(),lamp=new T.Group();
  s.node.add(lamp);
  glow(lamp,halo,0xffb447,1,8.74,1,12,.85);
  glow(lamp,halo,0xffe6aa,1,8.74,1,4,1);
  return (t,camera,sky)=>{
    // 太阳直射时关闭灯晕，避免白色塔顶过曝。
    lamp.visible=sky!==0;
    // 灯塔是远景层。保留小幅横向视差，避免换机位时穿过车头或从画面顶部截断。
    const tall=camera.aspect<=1;
    const parallax=(camera.position.x-8)*(tall?.12:.33)+Math.sin(t*.11);
    const offset=camera.aspect*(tall?21:8.1);
    s.node.position.set(-offset+parallax,tall?-.5:1.7,-59)
      .applyQuaternion(camera.quaternion).add(camera.position);
    s.node.scale.setScalar(tall?.82:1);
  };
}

export function createExpress(renderer){
  let running=false,raf,last=0,clock=0,mx=0,my=0;
  const host=document.querySelector('#express'),scene=new T.Scene();
  const camera=new T.PerspectiveCamera(43,1,.1,108);
  const rig=coverCamera(camera),scaler=createResolutionScaler();
  const switcher=document.querySelector('#shot');
  function showShot(name){
    switcher.querySelector('b').textContent=name;
    switcher.title=switcher.ariaLabel='切换机位，当前为'+name;
  }
  showShot(shots[0].name);
  switcher.onclick=()=>showShot(rig.next());
  const ambient=new T.HemisphereLight(0xffffff,0xd2c7d1,1.8),sun=new T.DirectionalLight(0xffffff,2.41);
  sun.position.set(4,10,6);
  const rim=new T.DirectionalLight(0x82acff,1);
  rim.position.set(2,4,-7);
  scene.add(ambient,sun,rim);
  const flock=new T.Group();scene.add(flock);
  const roll=train(scene),track=viaduct(scene),island=beacon(scene),birds=gulls(flock);
  let period=2;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  scene.fog=new T.FogExp2(0xa3d7f7,.0125);
  function resize(){
    if(!running)return;
    // 取容器真实 CSS 尺寸，与 #weather 一致实现 1:1 物理像素对齐，杜绝滚动条导致的拉伸模糊。
    const w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight;
    if(!w||!h)return;
    resizeBuffer(renderer,w,h,scaler.scale);
    camera.aspect=w/h;camera.fov=w<=h?56:43;
    // 偏移投影视锥给左边标题留空，保持车头的透视比例，不用压扁三维画面。
    camera.setViewOffset(w,h,-w*(w<=h?.01:.16),h*(w<=h?.212:-.01),w,h);
  }
  function draw(t){
    if(!running)return;
    raf=requestAnimationFrame(draw);
    const dt=Math.max(0,Math.min(.15,(t-last)/1000));
    if(dt<=0)return;
    if(scaler.sample((t-last)/1000))resize();
    last=t;
    const calm=reduce.matches;
    // 减弱动态效果（Windows 关闭“动画效果”时浏览器也会触发）只关闭镜头摇晃和鼠标视差。
    // 列车行进是封面的核心内容，不随系统设置停摆或减速，否则用户会误以为页面卡住。
    clock+=dt;
    rig.update(dt,clock,mx,my,calm);
    roll.update(clock);track(clock);island(clock,camera,period);
    if(flock.visible)birds(clock);
    renderer.render(scene,camera);
    if(switcher.hidden)switcher.hidden=false;
  }
  window.addEventListener('pointermove',e=>{
    if(running&&!reduce.matches&&e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
  });
  window.addEventListener('resize',resize);
  return {
    active(on){
      if(on===running)return;
      running=on;cancelAnimationFrame(raf);
      if(on){
        host.append(renderer.domElement);renderer.shadowMap.enabled=false;
        scaler.resetWindow();
        renderer.setClearColor(0,0);resize();
        // 封面材质少，直接绘制首帧，避免排在整张星图合成之后。
        last=performance.now()-16;draw(performance.now());
      }
    },
    setSky(i){
      const p=panoramas[i];
      period=i;
      // 夜里不画远处不可辨认的鸟群，省下每只鸟两次翅膀绘制。
      flock.visible=i!==2;
      roll.setSky(i);
      rim.intensity=[.35,.6,1.55][i];
      rim.color.set([0xe7ecff,0xffb082,0x709cff][i]);
      // 星夜模式保留深群青暗部反射与克制暖月光，让列车既清晰立体又融入梵高星空氛围。
      ambient.color.set(p.fill).lerp(new T.Color(0xffffff),[.1,.53,.42][i]);
      ambient.groundColor.set([0xd2c7d1,0xd8b8b8,0x273b63][i]);
      sun.color.set(p.sun);
      scene.fog.color.set(p.fog);
      sun.intensity=[2.27,2.37,1.62][i];
      ambient.intensity=[1.69,2.12,1.46][i];
    }
  };
}
