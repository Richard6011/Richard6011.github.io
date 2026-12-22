import * as T from 'three';
import {heatFrame,hotFloors,renderHeat,gauge} from './thermal.js';
import {field,plates,towers} from './community.js';
import {patrol,signalAt,facingBack} from './route.js';
import {bikes,parkingScan} from './parking.js';
import {lamps as observations} from './signal.js';
import {classifyLight,matchBuilding} from '../logic.js';
import {setText,vehicleCamera,control,choices,select} from './stage.js';
import {vision} from './vision.js';
import {icon} from '../icons.js';
import {optics} from './overlay.js';

const number=i=>i?'P'+i:'HOME';
const lampColors={'绿灯':'#44f59b','红灯':'#ff5136','黄灯':'#ffc03f','反光':'#ffffff'};

// 轨迹贴在沙盘地面，已经行驶和待经过的路线分别着色，重访同一转角时保留不同航点。
function routeOverlay(scene){
  const path=new T.Line(new T.BufferGeometry(),new T.LineDashedMaterial({color:0x7fa2b4,dashSize:.071,gapSize:.053}));
  const history=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x56ffcf}));
  scene.add(path,history);
  const pos=new T.BufferAttribute(new Float32Array(23*3),3);
  let tip=-1;
  history.geometry.setAttribute('position',pos);history.frustumCulled=false;
  return {
    branch(points){
      tip=-1;
      path.geometry.dispose();
      path.geometry=new T.BufferGeometry().setFromPoints(points.map(({x,z})=>new T.Vector3(x,.013,z)));
      path.computeLineDistances();
      points.forEach(({x,z},i)=>pos.setXYZ(i,x,.016,z));
    },
    move({x,z,index,points}){
      // 轨迹末端临时借用下一个航点。跨站跳转时先恢复原坐标，避免折线抄近路穿过街区。
      if(tip!==index+1&&points[tip])pos.setXYZ(tip,points[tip].x,.016,points[tip].z);
      tip=index+1;
      pos.setXYZ(tip,x,.016,z);
      history.geometry.setDrawRange(0,index+2);pos.needsUpdate=true;
    }
  };
}
export function community(ui){
  const {scene,root,$,aside,play,setView,redraw}=ui;
  const model=field(scene),overlay=routeOverlay(scene);
  const annotate=optics(root);
  const fallen=bikes.map(b=>b.down);
  let record=null;
  let run,rate=1,previous=-1,layer='light',floor=2,peak=38,hot=2,noise=0,temperature=26,humidity=54;
  aside.innerHTML=`<small>AIC　/　智慧社区</small><h2>社区巡检</h2>
    <div class="feature"><button class="jump-fire">${icon('locate')} 火点识别分解</button>
      <button class="jump-bike">${icon('play')} 扫停车区</button></div>
    <div class="row"><b>禁行牌位置</b><span>换线从起点出发</span></div>
    ${choices('branch',['禁止直行 · A','禁止左转 · B'])}
    <div class="row"><b>巡检航点</b><span class="coord"></span></div>
    <select aria-label="前往巡检航点"></select>
    <dialog class="focus-frame" aria-label="实拍帧的火点识别分解"></dialog>
    <div class="inspector">
      <section class="signal-panel">
        <div class="row"><b>信号灯输入</b><span>红 10 s / 绿 15 s / 黄 3 s</span></div>
        ${choices('light',['自动','红灯','绿灯','反光','黄灯'])}
        <canvas class="lamp-feed" width="600" height="210" aria-label="灯位亮度与绿色面积"></canvas>
        <strong class="light-result"></strong><p class="light-note"></p>
      </section>
      <section class="fire-panel" hidden>
        <div class="row"><b>楼宇火点 · 实拍样例</b><button class="enlarge">${icon('expand')} 放大</button></div>
        <canvas class="photo" aria-label="测试帧 169 的图像处理分解"></canvas>
        <div class="stages"></div>
        <div class="row"><strong class="vision-result"></strong><button class="replay"></button></div>
        <p class="vision-note"></p>${control('取景中心',15,85,1,32,'center')}
        <p>人工标框与楼名示例 · 拖到两楼中间，试试能否归楼。</p>
      </section>
      <section class="bike-panel" hidden>
        <div class="row"><b>停车带横移录像</b><span>20 Hz · 轨迹仿真</span></div>
        <strong class="bike-result"></strong>
        <div class="slots">${bikes.map((_,i)=>`<button data-slot="${i}"></button>`).join('')}</div>
        ${control('姿态误检比例',0,10,1,0,'noise')}
        <strong class="vote"></strong>
        <p>点车号切换实物姿态。以车号模拟跟踪 ID，命中 6 帧后计数。最近 10 帧内，单一姿态至少 3 票，累计分占比满 60% 才确认，改判需 75%。误检只改变投票。</p>
        <p>街区另有违停车辆，A 街和 B 街各 1 辆，单独统计。</p>
      </section>
      <section class="task-panel" hidden><b class="task-caption"></b><p class="task-description"></p>
        <div class="heat-input">${control('热源高度',1,6,.25,2,'heat')}${control('热源温度',22,45,1,38,'peak')}
          <canvas width="560" height="288" aria-label="热区重心和各层均温"></canvas><strong class="hot-result"></strong>
          <p>模拟 32 × 24 热图。白框表示楼面分层。忽略楼外和孤立的热像素，按四邻域连通热斑重心归层，且层均温达到 25 ℃ 才确认。</p></div>
        <div class="meter-input">${control('温度指针',0,50,1,26,'temp')}${control('湿度指针',0,100,2,54,'rh')}<strong class="gauge-result"></strong>
          <p>从指针角度反算 270° 刻度，温度按 1 ℃、湿度按 2% 取整。数显示例按固定一位小数解析，2351 → 235.1 kWh。</p></div>
        <button class="show-light">切换信号灯输入</button>
      </section>
    </div>`;
  $('.local-controls').innerHTML=`<button class="prev" aria-label="上一航点">${icon('left')}</button>
    <span class="meter"></span><button class="next" aria-label="下一航点">${icon('right')}</button>
    <button class="speed" title="播放倍速">1×</button>`;
  const scan=vision($('.photo'),root,redraw),lightCtx=$('.lamp-feed').getContext('2d');
  const tag=$('.scene-tag'),message=$('.hud-note'),selectPoint=$('select');
  const focusFrame=$('.focus-frame'),firePanel=$('.fire-panel');
  function expand(on){
    root.classList.toggle('expanded',on);$('.enlarge').innerHTML=icon(on?'shrink':'expand')+(on?'收起':'放大');
    // 复用同一个画布和分解进度。浏览器原生模态负责焦点约束，防止操作穿透到赛台。
    if(on){play(false);focusFrame.append(firePanel);focusFrame.showModal()}
    else{focusFrame.close();$('.inspector').append(firePanel)}
  }
  focusFrame.oncancel=e=>{e.preventDefault();expand(false)};
  $('.enlarge').onclick=()=>expand(!root.classList.contains('expanded'));
  function panel(name){
    layer=name;
    for(const id of ['signal','fire','task','bike'])$('.'+id+'-panel').hidden=(id==='signal'?'light':id)!==name;
    if(name!=='fire'&&root.classList.contains('expanded'))expand(false);
  }
  function change(branch){
    run=patrol(branch);
    select(root,'branch',branch);select(root,'light',0);
    const {points}=run.state;
    model.arrows.forEach((m,i)=>m.visible=i===branch);
    model.stop.position.set(branch?-1.42:-1.71,.013,branch?-.51:-.229);
    model.stop.rotation.y=branch?-Math.PI/2:Math.PI;
    overlay.branch(points);
    selectPoint.innerHTML=points.map(({title},i)=>`<option value="${i}">${number(i)}　${title}</option>`).join('');
    previous=-1;play(false);redraw();
  }
  function jump(i){
    play(false);run.jump(i);record=null;previous=-1;redraw();
  }
  const move=dir=>jump(T.MathUtils.clamp(run.state.index+dir,0,run.state.points.length-1));
  $('.prev').onclick=()=>move(-1);$('.next').onclick=()=>move(1);
  $('.jump-fire').onclick=()=>{
    jump(run.state.points.findIndex(p=>p.key===17));setView(1);panel('fire');expand(true);
  };
  function sweep(){
    run.parking();previous=-1;setView(1);play(true);
  }
  $('.jump-bike').onclick=sweep;
  const slots=Array.from(root.querySelectorAll('[data-slot]'));
  slots.forEach((button,i)=>button.onclick=()=>{
    fallen[i]=!fallen[i];model.slots[i](fallen[i]);redraw();
  });
  function countBikes(s){
    const start=s.points.find(p=>p.key===18);
    record=parkingScan(start.z,s.z,fallen,noise);
    const t=record.tracks.find(t=>t.visible)??record.tracks.at(-1);
    setText($('[data-value="noise"]'),noise*10+' %');
    setText($('.vote'),'#'+t.id+' · 命中 '+t.hits+' 帧　最高票占比 '+Math.round(t.ratio*100)+'%');
    if(layer!=='bike')panel('bike');
    setText($('.bike-result'),'已确认 '+record.total+' / '+bikes.length+'　正常 '+record.upright+'　倒伏 '+record.fallen+'　待判 '+record.unknown);
    for(const t of record.tracks){
      const b=slots[t.id-1];
      setText(b,'#'+t.id+' '+(!t.confirmed?'待计':t.pose===null?'待判':t.pose?'倒伏':'正常'));
      b.title='模型姿态 · '+(t.down?'倒伏':'正常');
      b.setAttribute('aria-pressed',String(t.down));
      b.classList.toggle('locked',t.confirmed);
      b.classList.toggle('scanning',t.visible);
    }
  }
  $('.show-light').onclick=()=>panel('light');
  $('.speed').onclick=e=>{rate=rate===4?1:rate*2;e.target.textContent=rate+'×'};
  selectPoint.onchange=()=>jump(+selectPoint.value);
  root.querySelectorAll('[data-branch]').forEach(b=>b.onclick=()=>change(+b.dataset.branch));
  root.querySelectorAll('[data-light]').forEach(b=>b.onclick=()=>{
    const mode=+b.dataset.light;run.setMode(mode);select(root,'light',mode);redraw();
  });
  function heat(){
    const values=heatFrame(floor,peak),stats=hotFloors(values);
    hot=stats.find(item=>item.hot)?.floor;
    renderHeat($('.heat-input canvas'),values,stats);
    setText($('.hot-result'),hot?'双重确认 · '+hot+' 楼异常':'未通过重心与均温检查');
    setText($('[data-value="peak"]'),peak+' ℃');
    model.hotspot.material.color.set(peak>=25?0xff672d:0x2371ab);
    redraw();
  }
  heat();
  $('[data-input="heat"]').oninput=e=>{floor=+e.target.value;heat()};
  $('[data-input="peak"]').oninput=e=>{peak=+e.target.value;heat()};
  $('[data-input="noise"]').oninput=e=>{noise=+e.target.value;record=null;redraw()};
  $('[data-input="temp"]').oninput=e=>{temperature=+e.target.value;redraw()};
  $('[data-input="rh"]').oninput=e=>{humidity=+e.target.value;redraw()};
  function info(point){
    const {key,kind}=point;
    $('.heat-input').hidden=kind!=='heat';
    $('.meter-input').hidden=kind!=='meter';
    if(key===0||kind==='light'){panel('light');return}
    if(kind==='fire'){panel('fire');scan.start(key===17?.32:.69);return}
    if(kind==='bike'){panel('bike');return}
    panel('task');
    const context={
      people:['街区计数','前视相机转向立牌。按所在街区累加人偶，双向点需要分别观察两侧。沙盘摆放了 A 街和 B 街各 8 人。'],
      turn:['原地转向','底盘对准下一段道路，再沿规划线移动。点选地面附近的航点可以跳转。'],
      sign:['路口决策',run.state.branch?'左侧禁止通行，沿外街直行，先看 D 楼。':'前方禁止直行，左转进入 A、B 街区。'],
      heat:['热成像与楼层对齐','把热区移到两层之间，观察均温与重心的判定。'],
      meter:['站房读表','切到车载视角，拖动指针模拟表盘变化。以左端为零，按扫过的角度换算读数。下方数显为 OCR 示例。'],
      plate:['车牌定位','先选最靠近画面中心的车牌，裁切后送入 OCR。1 号车位示例为 '+plates[0]+'。'],
      trash:['车牌与垃圾桶','面向 2 号车位读取 '+plates[1]+'，再掉头关联四个桶的颜色、桶盖和投放物。蓝、绿开盖，红、灰关盖。'],
      end:['归位','车头朝向街道，停回起点。可换禁行牌位置重跑另一条路线。']
    };
    const [title,desc]=context[kind];setText($('.task-caption'),title);setText($('.task-description'),desc);
  }
  function lamps(mode){
    const c=lightCtx,{scores,area,size,pixels}=observations[mode],decision=classifyLight(scores,area);
    const img=document.createElement('canvas');img.width=size*3;img.height=size;
    img.getContext('2d').putImageData(new ImageData(pixels,size*3,size),0,0);
    c.fillStyle='#071621';c.fillRect(0,0,600,210);
    c.textAlign='center';c.font='bold 24px Consolas';
    scores.forEach((value,i)=>{
      const x=113+i*187;
      c.shadowBlur=value>50?27:0;c.shadowColor=lampColors[mode];
      c.drawImage(img,i*size,0,size,size,x-62,17,124,124);c.shadowBlur=0;
      c.strokeStyle='#d7ffff';c.lineWidth=2;c.setLineDash([7,7]);c.beginPath();c.arc(x,79,39,0,2*Math.PI);c.stroke();
      c.fillStyle='#deedf5';c.fillText('V '+value+'%',x,179);
    });
    setText($('.light-result'),decision.label+' · 绿色连通域 '+area+' %');
    setText($('.light-note'),'模拟灯位 · '+decision.reason+' 绿区须达到 2%，连续两帧确认绿灯后放行。');
  }
  let oldLight='';
  change(0);
  return {
    vehicle:model.car,
    idle(dt){if(layer==='fire')scan.draw(dt)},
    overlay(camera){annotate(camera,run.state,ui.view,hot,temperature,humidity,record,scan.center)},
    startLabel:'开始巡检',ended:()=>run.state.done,reset:()=>change(run.state.branch),
    pick(ray){
      if(ui.view===1)return;
      // 按楼体包围盒选中高处的屋顶，避免点击楼牌时射线继续落到后方街区。
      const hits=towers.map(({z},i)=>{
        const box=new T.Box3(new T.Vector3(.323,0,z-.188),new T.Vector3(.697,.72,z+.188));
        const pos=ray.ray.intersectBox(box,new T.Vector3());
        return {i,d:pos?ray.ray.origin.distanceTo(pos):Infinity};
      }).sort((a,b)=>a.d-b.d);
      if(Number.isFinite(hits[0].d)){
        jump(run.state.points.findIndex(p=>p.key===(hits[0].i?18:17)));setView(1);return;
      }
      const p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());
      if(!p)return;
      if(p.x>1.38&&p.x<1.99&&p.z> -1.41&&p.z<-.12){sweep();return}
      let best=.28,idx=-1;
      run.state.points.forEach(({x,z},i)=>{
        const d=Math.hypot(x-p.x,z-p.z);if(d<best){best=d;idx=i}
      });
      if(idx>=0)jump(idx);
    },
    update(dt,wall){
      const s=run.state;
      if(dt>0){run.update(dt*rate);if(s.done)play(false)}
      const point=s.points[s.index],mode=signalAt(s.clock,s.mode);
      if(previous!==s.index){
        previous=s.index;selectPoint.value=String(s.index);info(point);
        $('.prev').disabled=!s.index;$('.next').disabled=s.index===s.points.length-1;
        setText($('.meter'),number(s.index)+' / '+(s.points.length-1));
      }
      if(oldLight!==mode){oldLight=mode;lamps(mode);model.lights.forEach(light=>light(mode))}
      model.hotspot.position.y=.079+(floor-1)*.084;
      setText($('[data-value="heat"]'),floor+' F');
      setText($('[data-value="temp"]'),temperature+' ℃');
      setText($('[data-value="rh"]'),humidity+' %');
      model.needles.forEach((hand,i)=>hand.rotation.z=(.5-(i?humidity/100:temperature/50))*Math.PI*1.5);
      if(point.kind==='meter'){
        const [a,b]=model.needles.map((hand,i)=>gauge(hand.rotation.z,i?100:50,i?2:1));
        setText($('.gauge-result'),a.sweep.toFixed(1)+'° → '+a.value+' ℃　'+b.sweep.toFixed(1)+'° → '+b.value+' %');
      }
      model.car.position.set(s.x,.009,s.z);model.car.rotation.y=s.yaw;
      const recording=point.key===18&&facingBack(s)||point.key===19;
      if(recording){
        if(dt||!record||record.tracks.some((t,i)=>t.down!==fallen[i])||layer!=='bike')countBikes(s);
      }else record=null;
      if(layer==='fire')scan.draw(dt>0?wall*rate:wall);
      overlay.move(s);
      setText($('.coord'),(1.7-s.x).toFixed(2)+' , '+(s.z+1.71).toFixed(2)+' m');
      setText(tag,(s.branch?'B':'A')+'  /  '+s.clock.toFixed(1)+' s　·　路线仿真');
      let desc=point.title;
      if(record)desc=(point.key===19?'录像结束':'横移录像')+'　·　正常 '+record.upright+'　倒伏 '+record.fallen;
      else if(s.phase==='move')desc='前往 '+number(s.index+1)+' · '+s.points[s.index+1].title;
      else if(!point.key&&ui.view!==1)desc='拖动环视 · 点楼宇或停车区体验';
      else if(point.kind==='light')desc=mode+(s.frame?.label==='绿灯'?(s.frame.confirmed?' · 已确认':' · 第 1 帧'):' · 停车等待');
      else if(point.key===17&&facingBack(s))desc='3 号车位 · '+plates[2];
      else if(point.key===17)desc=towers[matchBuilding(scan.center).index]?.name??'两楼间的取景 · 暂缓播报';
      else if(point.key===18)desc=towers.slice(1).map(t=>t.name+' '+t.count+' 处').join('　·　');
      setText(message,desc);
      return dt>0;
    },
    shot(view,aspect){
      const s=run.state,point=s.points[s.index];
      model.car.visible=view!==1;
      if(view===1){
        // 相机在车顶中轴，近处仍能看到完整的标牌、表盘和楼面底部，避免底盘遮住任务。
        const still=s.phase==='hold',second=facingBack(s);
        const kind=still?point.kind:'moving';
        const near=kind==='heat'||kind==='fire'&&!second;
        const light=kind==='light'&&(point.key!==8||s.wait>=1.1);
        const y=near?.422:kind==='sign'?.475:light?.466:kind==='meter'?.224:record?.066:kind==='moving'?.209:.096;
        const fov=near?point.key===18?94:85:kind==='sign'?83:kind==='meter'?80:76;
        let shift=kind==='heat'&&s.branch?-.26:near&&point.key===18?-.135:0;
        // 实拍两块楼牌的中心约在 32% 和 69%。沿它们之间插值，让取景滑杆也带动车载镜头。
        if(near&&point.key===17){
          const fraction=T.MathUtils.clamp((scan.center-.32)/.37,0,1);
          const z=T.MathUtils.lerp(towers[0].z,towers[1].z,fraction);
          shift=(z-s.z)*.825/(s.x-.025-.635);
        }
        return vehicleCamera(model.car,[0,.247,.025],[shift,y,.85],fov);
      }
      const top=view===2;
      return {focus:[0,0,.24],distance:(top?7.04:7.82)*Math.max(1,(top?1:1.08)/aspect),pitch:.976,yaw:.27,fov:43};
    }
  };
}
