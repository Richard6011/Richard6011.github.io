import * as T from 'three';
import {Shapes} from '../world/shapes.js';
import {control,choices,select,setText,studio,shadow,decal,finishStage,vehicleCamera} from './stage.js';
import {rover} from './vehicles.js';
import {nodes,edges,blocks,stops,drive,startRun,pursuit} from './navigation.js';

function course(scene){
  studio(scene,3,0x142634,3.25,4.46);
  const s=new Shapes(scene);
  s.box(0x657d8c,0,-.055,0,3.27,.103,4.49);
  for(const [a,b] of edges){
    const [x,z]=nodes[a],[u,v]=nodes[b],h=Math.abs(x-u),w=Math.abs(z-v);
    s.box(0xe2eaed,(x+u)/2,.001,(z+v)/2,h+.46,.01,w+.46);
    for(const k of [-1,1]){
      const px=(x+u)/2+(h?0:k*.234),pz=(z+v)/2+(w?0:k*.234);
      s.box(0xfff6de,px,.051,pz,h?Math.max(.028,h-.452):.028,.096,w?Math.max(.028,w-.452):.028);
    }
  }
  stops.forEach((n,i)=>{
    const [x,z]=nodes[n];
    s.tube(0x0e8087,x,.009,z,.128,.009);
    decal(scene,String(i+1).padStart(2,'0'),{x,y:.015,z,width:.7,height:.201,flat:true});
  });
  for(let row=0;row<3;row++)for(let col=0;col<3;col++){
    const x=(col-1)*.8,z=-.2+row*.8;
    s.box(0x617b88,x,.086,z,.264,.154,.264);
    s.box(0x2b4657,x,.178,z,.3,.035,.3);
    for(const k of [-1,1]){
      s.box(0xf8b834,x+.092*k,.201,z,.052,.012,.287,[0,.34,0]);
      if(col===2)s.box(0x23394d,x+.4+k*.284,.263,z,.038,.526,.086);
    }
    if(col===2){
      s.box(0x203b52,x+.4,.548,z,.64,.064,.164);
      s.box(0x59fce0,x+.4,.512,z,.49,.013,.084,null,true);
    }
  }
  for(const k of [-1,1]){
    s.box(0x235270,k*.955,.234,-1.57,.577,.462,.525);
    for(let i=-1;i<2;i++)s.box(0x98c6cd,k*.955,.244+i*.094,-1.302,.39,.033,.023);
    s.box(0xeeb055,k*.955,.486,-1.57,.597,.056,.542);
  }
  finishStage(s);
  const obstacle=new Shapes(scene);
  obstacle.box(0xef7333,0,.135,0,.417,.27,.24);
  for(let j=-1;j<2;j++)obstacle.box(0x162939,j*.117,.133,0,.044,.261,.247,[0,0,.35]);
  const car=rover(scene,0x06c9c2);shadow(car,.65,.67,.011);
  const line=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xe76b30}));
  scene.add(line);
  return {car,barrier:obstacle.finish(),line};
}
function pathDisplay(canvas,{angle,lateral:off,d:lookahead,k}){
  const c=canvas.getContext('2d');
  c.fillStyle='#071522';c.fillRect(0,0,600,330);
  const cx=300,cy=289;
  c.strokeStyle='#183343';c.lineWidth=1;
  for(let i=0;i<600;i+=35){c.beginPath();c.moveTo(i,0);c.lineTo(i,330);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(600,i);c.stroke()}
  c.save();c.translate(cx,cy);c.rotate(angle);
  c.fillStyle='#164653';c.fillRect((off-.226)*510,-475,.452*510,600);
  c.fillStyle='#83b5c2';
  for(let i=-2;i<16;i++)c.fillRect(off*510-2,-i*33,4,16);
  c.fillStyle='#ffcf67';c.beginPath();c.arc(off*510,-lookahead*510,11,0,7);c.fill();
  c.restore();c.strokeStyle='#56f1bc';c.lineWidth=5;c.beginPath();c.moveTo(cx,cy);
  for(let i=0;i<=35;i++){
    const r=i/70;
    c.lineTo(cx+(k?(1-Math.cos(k*r))/k:0)*510,cy-510*(k?Math.sin(k*r)/k:r));
  }
  c.stroke();c.fillStyle='#fdf3d7';c.fillRect(cx-21,cy-13,42,32);
}
export function recon(ui){
  const {scene,root,$,aside,play,redraw}=ui;
  const {car,line,barrier}=course(scene);
  let mode=0,s,look=.2;
  aside.innerHTML=`<small>ROBOCUP　/　视觉循迹仿真</small><h2>侦查机器人</h2>
    <b>设置路障</b>${choices('block',['畅通','封左路','封右路'])}
    <p>按赛道拓扑访问 12 个巡逻点。换路障后重新规划，橙线标出新的行驶路线。</p>
    <div class="row"><b>俯视中心线</b><span>前视点 · 黄色</span></div>
    <canvas class="path-feed" width="600" height="330" aria-label="前视点和预测转向"></canvas>
    ${control('前视距离',12,46,1,20,'look')}
    <strong class="curve"></strong><p>在直路上点「横向偏移」，看绿色预测线如何回到虚线。前视距离越短，同样偏差下的转向越急。</p>
    <p>图中用赛道几何模拟分割结果。实车由 RK3588 从前视图提取道路，再投影到俯视平面。</p>`;
  $('.local-controls').innerHTML='<button class="offset">横向偏移</button>';
  $('.offset').onclick=()=>{
    if(s.done)reset();
    const [x,z]=nodes[s.route[s.i]],[u,v]=nodes[s.route[s.i+1]];
    const a=Math.atan2(u-x,v-z);
    // 以道路中线为基准，连续点击也不会把车推过路沿。
    if(u===x)s.x=x+.092*Math.cos(a);else s.z=z-.092*Math.sin(a);
    redraw();
  };
  function reset(){
    s=startRun(blocks[mode]);select(root,'block',mode);
    barrier.visible=!!mode;
    if(mode){
      const [[x,z],[u,v]]=blocks[mode].map(k=>nodes[k]);barrier.position.set((x+u)/2,0,(z+v)/2);
    }
    line.geometry.dispose();line.geometry=new T.BufferGeometry().setFromPoints(s.route.map(n=>new T.Vector3(nodes[n][0],.022,nodes[n][1])));
    play(false);redraw();
  }
  root.querySelectorAll('[data-block]').forEach(b=>b.onclick=()=>{mode=+b.dataset.block;reset()});
  $('[data-input="look"]').oninput=e=>{look=+e.target.value/100;redraw()};
  reset();
  return {reset,startLabel:'出发',ended:()=>s.done,
    update(dt){
      if(dt){drive(s,dt,look);if(s.done)play(false)}
      car.position.set(s.x,.018,s.z);car.rotation.y=s.yaw;
      setText($('.scene-tag'),'巡逻点　'+s.visits+' / 12');
      setText($('.hud-note'),s.done?'巡逻结束 · 已归位':s.route[s.i]+' → '+s.route[s.i+1]+(s.turn?'　路口对正':'　视觉循迹'));
      const target=pursuit(s,look);
      setText($('.curve'),'转向曲率 κ = '+target.k.toFixed(2)+' m⁻¹');
      setText($('[data-value="look"]'),Math.round(look*100)+' cm');
      pathDisplay($('.path-feed'),target);return dt>0;
    },
    shot(view,aspect){
      if(view===1)return vehicleCamera(car,[0,.226,.175],[0,.035,.95],76);
      return {distance:(view===2?7.56:8.2)*Math.max(1,.94/aspect),pitch:1.026,yaw:.41,focus:[0,0,.22]};
    }
  };
}
