import * as T from 'three';
import {Shapes} from '../world/shapes.js';
import clip from './clip.json';
import {studio,finishStage,setText,select,choices,control} from './stage.js';

// BVH 已离线做过父子变换，展示时只需按小端序解码毫米坐标。九段肢体与躯干来自同一帧。
const bytes=Uint8Array.from(atob(clip.points),c=>c.charCodeAt(0));
const raw=new DataView(bytes.buffer);
const bones=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[3,7],[7,8],[8,9],[0,10],[10,11],[11,12],[0,13],[13,14],[14,15]];
const probes=[1,4,5,7,8,10,11,13,14];
const axis=new T.Vector3(0,1,0);
const read=(frame,j)=>new T.Vector3(...[0,2,4].map(i=>raw.getInt16((frame*clip.joints.length+j)*6+i,true)/1000));
function motionStage(scene){
  studio(scene,2.4,0x0b162d);
  const s=new Shapes(scene);
  s.tube(0x121f3a,0,-.087,0,1.72,.127);
  for(const r of [.49,.96,1.57])s.ring(r>1?0x57e6f1:0x32647a,0,-.014,0,r);
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30;
    s.box(0x5bd9f3,1.4*Math.sin(a),-.018,1.4*Math.cos(a),.012,.005,i%5?.053:.143,[0,a,0],true);
  }
  for(let i=-8;i<=8;i++){
    const a=i*.158,h=1.58+.48*Math.cos(a*3);
    s.box(0x193251,1.64*Math.sin(a),h/2,1.64*Math.cos(a),.089,h,.053,[0,a,0]);
    s.box(i%2?0x74d6fe:0x647ef5,1.64*Math.sin(a),h,1.64*Math.cos(a),.092,.021,.06,null,true);
  }
  finishStage(s);
}
function skeleton(scene){
  const sphere=new T.SphereGeometry(1,18,12),cylinder=new T.CylinderGeometry(.8,1,1,12);
  const joints=clip.joints.map((_,i)=>{
    const m=new T.Mesh(sphere,new T.MeshStandardMaterial({color:0x254763}));
    m.scale.setScalar(i===0?.091:.047);scene.add(m);return m;
  });
  const segments=bones.map(()=>{
    const m=new T.Mesh(cylinder,new T.MeshStandardMaterial({color:0xb5cfe2}));scene.add(m);return m;
  });
  // 胸部参考和四肢八路 IMU。按佩戴照片增加环形绑带、板座、芯片和状态灯。
  const devices=probes.map((bone,i)=>{
    const s=new Shapes(scene);
    const radius=bone<3?.102:bone===10||bone===13?.069:.045;
    const z=-radius-.009;
    s.tube(0x10202f,0,0,0,radius*1.08,.042);
    s.soft(0x142539,0,0,z,.079,.064,.024);
    s.box(0x12827e,0,0,z-.014,.067,.05,.004);
    s.box(0x152131,0,0,z-.019,.027,.028,.008);
    for(const k of [-1,1])for(let n=-2;n<=2;n++)s.box(0xfbbf5b,.026*k,n*.009,z-.018,.007,.004,.003);
    const led=new T.Mesh(new T.BoxGeometry(.056,.009,.004),new T.MeshBasicMaterial());
    led.position.set(0,.024,z-.018);s.node.add(led);
    const device=s.finish();device.userData={led,index:i};return device;
  });
  const head=new T.Mesh(sphere,new T.MeshStandardMaterial({color:0xd8e6f7}));
  head.scale.set(.112,.138,.11);scene.add(head);
  const trail=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xffbf53}));
  const attr=new T.BufferAttribute(new Float32Array(3*50),3);trail.geometry.setAttribute('position',attr);
  trail.frustumCulled=false;scene.add(trail);
  function pose(frame,probe){
    joints.forEach((m,i)=>m.position.copy(read(frame,i)));
    head.position.copy(joints[3].position);head.position.y+=.157;
    bones.forEach(([a,b],i)=>{
      const p=joints[a].position,q=joints[b].position,vector=q.clone().sub(p),m=segments[i];
      m.position.lerpVectors(p,q,.5);
      const r=i<3?.102:i===9||i===12?.069:.045;
      m.scale.set(r,vector.length(),r);m.quaternion.setFromUnitVectors(axis,vector.normalize());
      m.material.color.setHex(i===probes[probe]?0xffac35:0xbacee1);
      const index=probes.indexOf(i);
      if(index>=0){
        const device=devices[index];device.position.copy(m.position);
        // 只有骨点位置，没有绕骨轴的扭转实录。以朝前方向为绑带参考，避免垂直向下时四元数翻面。
        const lateral=new T.Vector3().crossVectors(vector,new T.Vector3(0,0,1));
        if(lateral.lengthSq()<1e-6)lateral.set(1,0,0);
        lateral.normalize();
        device.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(lateral,vector,new T.Vector3().crossVectors(lateral,vector)));
        device.userData.led.material.color.setHex(index===probe?0xff822d:0x21e2ee);
      }
    });
    const count=Math.min(50,frame+1),end=bones[probes[probe]][1];
    for(let j=0;j<count;j++)read(frame-j,end).toArray(attr.array,j*3);
    attr.needsUpdate=true;trail.geometry.setDrawRange(0,count);
  }
  return {devices,segments,pose};
}
export function capture(ui){
  const {scene,root,$,aside,play,redraw}=ui;
  motionStage(scene);
  const {devices,segments,pose}=skeleton(scene);
  let cursor=0,speed=1,probe=4,dirty=true;
  const names=['胸部','左上臂','左前臂','右上臂','右前臂','左大腿','左小腿','右大腿','右小腿'];
  aside.innerHTML=`<small>WS63　/　实录回放</small><h2>人体动捕</h2>
    <p>2026.07.18　·　498 帧　·　60 Hz</p>
    ${control('回放帧',1,clip.frames,1,1,'frame')}
    <div class="row"><b>选择身体部位</b><span>点击发光节点</span></div>
    ${choices('joint',names)}
    <strong class="segment"></strong><canvas class="pose-chart" width="600" height="198" aria-label="所选骨段与竖直方向的夹角变化"></canvas>
    <div class="telemetry"><strong class="motion-rate"></strong><p class="channel"></p></div>
    <p>从实录 BVH 读取骨段两端坐标。曲线为骨段与竖直向上的夹角，黄线为末端近 50 帧轨迹。相邻帧的骨段方向夹角乘以 60 得到方向变化率，不含绕自身轴线的扭转。</p>
    <p>四肢各由一块 WS63 通过 CD4053 分时读取两颗 BNO085，加上胸部参考共九路。头部、绑带朝向和板座为示意。</p>`;
  $('.local-controls').innerHTML='<button class="prev">上一帧</button><button class="next">下一帧</button><button class="speed">1×</button>';
  const c=$('.pose-chart').getContext('2d'),slider=$('[data-input="frame"]');
  const angles=probes.map(i=>Array.from({length:clip.frames},(_,f)=>{
    const [a,b]=bones[i];return read(f,b).sub(read(f,a)).angleTo(axis)*180/Math.PI;
  }));
  function seek(index){
    cursor=T.MathUtils.clamp(index,0,clip.frames-1);dirty=true;play(false);
  }
  function choose(i){probe=i;select(root,'joint',probe);dirty=true;redraw()}
  choose(probe);
  $('.prev').onclick=()=>seek(Math.floor(cursor)-1);
  $('.next').onclick=()=>seek(Math.floor(cursor)+1);
  $('.speed').onclick=e=>{speed=speed===1?.25:speed===.25?.5:1;e.target.textContent=speed+'×'};
  slider.oninput=()=>seek(+slider.value-1);
  root.querySelectorAll('[data-joint]').forEach(b=>b.onclick=()=>choose(+b.dataset.joint));
  return {
    auto:true,reset:()=>seek(0),startLabel:'播放',
    pick(ray){
      const hit=ray.intersectObjects([...devices,...segments],true)[0]?.object;
      if(!hit)return;
      const i=hit.parent.userData.index??probes.indexOf(segments.indexOf(hit));
      if(i>=0)choose(i);
    },
    update(dt){
      if(dt)cursor=(cursor+dt*speed/clip.seconds)%clip.frames;
      if(!dirty&&!dt)return false;
      dirty=false;
      const f=Math.floor(cursor),data=angles[probe];
      pose(f,probe);slider.value=f+1;
      setText($('[data-value="frame"]'),(f+1)+' / '+clip.frames);
      const [a,b]=bones[probes[probe]],prev=Math.max(0,f-1);
      const rate=read(f,b).sub(read(f,a)).angleTo(read(prev,b).sub(read(prev,a)))*180/Math.PI/clip.seconds;
      const tipSpeed=read(f,b).distanceTo(read(prev,b))/clip.seconds;
      setText($('.motion-rate'),f?'方向变化 '+rate.toFixed(1)+' °/s　末端 '+tipSpeed.toFixed(2)+' m/s':'首帧 · 等待下一帧');
      setText($('.channel'),probe===0?'胸部参考 · 单路姿态':names[probe].slice(0,1)+(probe<=4?'臂':'腿')+'节点 · '+(probe%2?'近端':'远端')+'传感器');
      setText($('.segment'),names[probe]+'　'+data[f].toFixed(1)+'°');
      setText($('.scene-tag'),'BVH　/　'+(f*clip.seconds).toFixed(2)+' s');
      setText($('.hud-note'),names[probe]+'　·　拖动旋转观察');
      c.fillStyle='#051324';c.fillRect(0,0,600,198);
      c.strokeStyle='#2c536b';c.lineWidth=1;
      for(let i=0;i<9;i++){c.beginPath();c.moveTo(i*75,0);c.lineTo(i*75,198);c.stroke()}
      c.beginPath();c.strokeStyle='#54e3d0';c.lineWidth=3;
      data.forEach((a,i)=>c.lineTo(i*600/(clip.frames-1),190-a));c.stroke();
      c.fillStyle='#ffd070';c.fillRect(f*600/(clip.frames-1),0,3,198);return true;
    },
    shot(view,aspect){
      if(view===1)return {focus:devices[probe].position.toArray(),distance:1.59,yaw:2.69,pitch:.14};
      return {focus:[0,.88,0],distance:(view===2?4.9:3.45)*Math.max(1,.72/aspect),yaw:2.72,pitch:.16};
    }
  };
}
