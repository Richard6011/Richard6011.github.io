import * as T from 'three';
import {Shapes} from '../world/shapes.js';
import {studio,decal,shadow,finishStage,control,select,choices,setText} from './stage.js';
import {newBall,integrate,projectBall,trackAt,lap,requirements} from './balance-logic.js';

const steel=0x1a2733,white=0xf9f5e7,orange=0xff672b,cyan=0x04edd1;
function track(scene){
  studio(scene,2.03,0x132836,3.04,1.83);
  const s=new Shapes(scene);
  s.box(0x8d775e,0,-.043,0,3.08,.083,1.86);
  s.box(0xf6f7f0,0,-.0035,0,3.04,.007,1.82);
  // 轨迹为平面带，按法向各偏移 9 mm，避免管状网格误导实际的黑线宽度。
  const pts=[],index=[];
  for(let i=0;i<=320;i++){
    const [x,z,yaw]=trackAt(lap*i/320);
    for(const side of [-.009,.009])pts.push(x+Math.sin(yaw)*side,.001,z+Math.cos(yaw)*side);
    const j=i*2;if(i)index.push(j-2,j-1,j,j,j-1,j+1);
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(index);
  scene.add(new T.Mesh(geo,new T.MeshBasicMaterial({color:0x131e27,side:T.DoubleSide})));
  s.box(steel,-.75,.001,-.5,.018,.003,.05);s.box(steel,-.75,.001,-.5,.001,.002,.3);
  for(const [x,z,l] of [[-.75,-.7,'A'],[.75,-.7,'B'],[.75,.69,'C'],[-.75,.69,'D']]){
    decal(scene,l,{x,y:.003,z,width:.405,height:.134,flat:true,color:'#123547'});
  }
  for(let i=0;i<31;i++)s.box(0x4e8292,(i-15)*.05,.001,.175,.002,.002,i%5?.019:.049);
  decal(scene,'1.50 m',{z:.104,y:.003,width:.351,height:.091,flat:true,color:'#116173'});
  decal(scene,'H   /   2026',{z:-.102,y:.002,width:.584,height:.132,flat:true,color:'#315871'});
  for(const x of [-1.39,1.39])for(const z of [-.76,.76]){
    s.box(0x235069,x,.003,z,.101,.006,.019);s.box(0x235069,x,.003,z,.019,.006,.101);
  }
  finishStage(s);
}
function buildCar(scene){
  const s=new Shapes(scene);
  s.soft(steel,0,.044,0,.323,.027,.176);
  s.box(orange,.01,.056,0,.315,.009,.174);
  for(const k of [-1,1]){
    s.box(0x126679,0,.066,k*.054,.185,.014,.055);
    for(let i=0;i<7;i++)s.box(k>0?steel:0xffc766,-.078+.021*i,.079,k*.055,.012,.012,.031);
    for(const j of [-1,1]){
      s.tube(steel,.107*j,.033,.096*k,.032,.023,[Math.PI/2,0,0]);
      s.tube(0x87a7c1,.107*j,.033,.11*k,.022,.006,[Math.PI/2,0,0]);
      s.tube(orange,.107*j,.033,.114*k,.01,.007,[Math.PI/2,0,0]);
    }
    s.beam(white,[0,.056,.08*k],[0,.274,.052*k],.004);
  }
  s.box(steel,0,.273,0,.041,.018,.122);
  s.tube(0x006a80,0,.258,0,.014,.021);
  s.box(white,-.125,.094,0,.022,.075,.042);
  s.box(steel,.116,.09,0,.042,.059,.041);
  s.box(white,.16,.042,0,.014,.019,.086);
  s.box(0x3bf7f0,.157,.059,0,.011,.007,.048,null,true);
  const node=s.finish();shadow(node,.57,.37);
  const arm=new Shapes(node);
  arm.box(white,.125,0,0,.25,.005,.02);
  for(const k of [-1,1])arm.box(white,.125,.004,k*.0084,.25,.01,.003);
  arm.box(white,.125,.003,.016,.25,.004,.013);
  for(let i=0;i<=250;i++)arm.box(i===125?orange:steel,i*.001,.0056,.014,.00034,.0005,i%10===5?.01:i%5?.003:.006);
  for(const x of [0,.25])arm.box(steel,x,.009,0,.002,.021,.02);
  const beam=arm.finish();beam.position.set(-.125,.132,0);
  const ball=new T.Mesh(new T.SphereGeometry(.005,32,20),new T.MeshStandardMaterial({color:0x8b9aa4,metalness:.55,roughness:.15}));
  beam.add(ball);
  const aim=new T.Mesh(new T.BoxGeometry(.003,.001,.021),new T.MeshBasicMaterial({color:cyan}));
  beam.add(aim);
  const servo=new T.Mesh(new T.CylinderGeometry(.005,.005,1),new T.MeshStandardMaterial({color:0xe0cc9d}));
  node.add(servo);
  return {node,ball,beam,aim,servo};
}

function trace(canvas,s){
  const c=canvas.getContext('2d');
  c.fillStyle='#07151f';c.fillRect(0,0,620,220);c.lineWidth=1;
  for(const y of [35,72.5,110,147.5,185]){
    c.strokeStyle='#23424f';c.beginPath();c.moveTo(0,y);c.lineTo(620,y);c.stroke();
  }
  for(const j of [2,1]){
    c.beginPath();c.setLineDash(j===1?[]:[9,7]);c.strokeStyle=j===1?'#4becc6':'#ffcd79';c.lineWidth=3;
    for(const r of s.history)c.lineTo(607-(s.t-r[0])*94,110-r[j]*9);
    c.stroke();
  }
  c.setLineDash([]);c.fillStyle='#83aabc';c.font='19px Consolas';c.fillText('cm',10,23);c.fillText('0',10,105);
}
export function balance(ui){
  const {scene,$,aside,root,redraw,play}=ui;
  track(scene);const car=buildCar(scene);
  let mode=0,target=-5,s=newBall(),gain=1,brakeCm=8,rate=1;
  aside.innerHTML=`<small>TI　/　H 题 · 控制仿真</small><h2>车载平衡滚球</h2>
    ${choices('req',requirements.map(a=>a[0]))}
    <p class="rule"></p><div class="target">${control('指定位置',-10,10,.5,-5,'goal')}</div>
    <div class="braking">${control('提前刹车',0,18,.5,8,'brake')}
      <p>仿真巡航速度 0.34 m/s，减速度 0.72 m/s²。试着改变制动距离，让车身中心停在 A 点。</p></div>
    <div class="row"><strong class="values"></strong><span class="time"></span></div>
    <canvas class="plot" width="620" height="220" aria-label="钢球位置和目标曲线"></canvas>
    <div class="row"><b>实线 · 球心</b><span>虚线 · 目标位置</span></div>
    ${control('反馈增益',.35,2.5,.05,1,'gain')}
    <div class="row"><b>图传标定 · 点击图中钢球</b><span>实拍</span></div>
    <button class="calibration" aria-label="在图传上选择球心"><img src="./assets/ball.webp" alt="H 题小车的俯视实拍"><i></i></button>
    <p class="reading"></p>`;
  $('.local-controls').innerHTML='<button class="nudge">施加扰动</button><button class="speed" title="播放倍速">1×</button>';
  $('.speed').onclick=e=>{rate=rate===4?1:rate*2;e.target.textContent=rate+'×'};
  const reset=()=>{
    s=newBall(mode,target,brakeCm);select(root,'req',mode);$('.target').hidden=mode!==3;$('.braking').hidden=mode!==4;
    setText($('.rule'),[
      '静止时从 0 到 +5 cm，再折返至 −5 cm。5 秒内完成，超调不超过 1 cm。',
      '8 秒内通过 1.5 m 的 AB 直道，钢球偏离中心不超过 1 cm。',
      '30 秒内顺时针跑完一圈，钢球偏离中心不超过 1 cm。',
      '起点放在指定位置，30 秒内完成整圈，保持误差在 ±1 cm 内。',
      '顺时针循迹一圈，20 秒内在 A 点停车，停车偏差不超过 2 cm。'
    ][mode]);
    play(false);redraw();
  };
  root.querySelectorAll('[data-req]').forEach(b=>b.onclick=()=>{mode=+b.dataset.req;reset();ui.setView(mode===0?1:0)});
  $('.nudge').onclick=()=>{if(s.done)reset();s.v+=s.x>=0?-21:21;play(true)};
  $('[data-input="gain"]').oninput=e=>{gain=+e.target.value;redraw()};
  $('[data-input="goal"]').oninput=e=>{target=+e.target.value;reset()};
  $('[data-input="brake"]').oninput=e=>{brakeCm=+e.target.value;reset()};
  function calibrate(x,y){
    const px=Math.max(98,Math.min(x,637)),position=projectBall(px,y);
    $('.calibration i').style.left=px/6.4+'%';
    setText($('.reading'),'x = '+Math.round(px)+' px → '+position.toFixed(2)+' cm。标定零位在 372 px，左右两段分别换算。');
  }
  $('.calibration').onclick=e=>{
    const rect=e.currentTarget.getBoundingClientRect();
    calibrate((e.clientX-rect.left)*640/rect.width,(e.clientY-rect.top)*480/rect.height);
  };
  calibrate(266,266);reset();
  return {
    reset,ended:()=>s.done,startLabel:'开始实验',
    update(dt){
      if(dt){integrate(s,dt*rate,gain);if(s.done)play(false)}
      const [x,z,yaw]=trackAt(s.d);
      car.node.position.set(x,.002,z);car.node.rotation.y=yaw;
      car.beam.rotation.z=s.angle;
      car.ball.position.set(.125+s.x/100,.0076,0);car.aim.position.set(.125+s.goal/100,.0059,.017);
      const height=.132+.241*Math.sin(s.angle)-.091;
      car.servo.scale.y=height;car.servo.position.set(.116,.091+height/2,0);
      setText($('.scene-tag'),'H  /  '+requirements[mode][0]+'　·　'+s.d.toFixed(2)+' m');
      const error=mode===4?'停车偏差 '+(100*Math.abs(s.d-lap)).toFixed(2):'峰值偏差 '+s.peak.toFixed(2);
      setText($('.hud-note'),s.done?(s.passed?'仿真达标':'超出限制')+' · '+error+' cm':'梁角 '+(s.angle*180/Math.PI).toFixed(2)+'°　·　目标 '+s.goal+' cm');
      setText($('.values'),'球心 '+s.x.toFixed(2)+' cm');setText($('.time'),s.t.toFixed(2)+' s');
      setText($('[data-value="brake"]'),brakeCm+' cm');
      setText($('[data-value="gain"]'),gain.toFixed(2)+' ×');setText($('[data-value="goal"]'),target+' cm');
      if(dt||!s.t)trace($('.plot'),s);return dt>0;
    },
    shot(view,aspect){
      if(view===1){
        // 装在车上的相机俯看凹槽，取局部 +Z 的微小偏移固定左右方向。
        const eye=car.node.localToWorld(new T.Vector3(0,.249,.028));
        const look=car.node.localToWorld(new T.Vector3(0,.132,0));
        return {eye,look,fov:2*Math.atan(.148/(.12*aspect))*180/Math.PI};
      }
      return {distance:(view===2?2.9:3.31)*Math.max(1,1.55/aspect),pitch:.95,yaw:.19};
    }
  };
}
