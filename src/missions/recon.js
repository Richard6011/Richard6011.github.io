import {control,choices,select,setText,vehicleCamera} from './stage.js';
import {segment,tunnels,obstacles,stops} from './course.js';
import {reconOverlay} from './recon-overlay.js';
import {course} from './recon-field.js';
import {drive,startRun,pursuit,seekEvent} from './navigation.js';
import {size} from './inspection.js';

function pathDisplay(canvas,{angle,lateral:off,d:lookahead,k}){
  const c=canvas.getContext('2d');
  c.fillStyle='#071522';c.fillRect(0,0,600,330);
  const cx=300,cy=289;
  c.strokeStyle='#183343';c.lineWidth=1;
  for(let i=0;i<600;i+=35){c.beginPath();c.moveTo(i,0);c.lineTo(i,330);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(600,i);c.stroke()}
  c.save();c.translate(cx,cy);c.rotate(angle);
  c.fillStyle='#164653';c.fillRect((off-.1)*510,-475,.2*510,600);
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
function showMask(canvas,mask){
  const c=canvas.getContext('2d');
  c.fillStyle='#fff7df';c.fillRect(0,0,size,size);
  c.fillStyle='#122733';
  if(mask)mask.forEach((p,i)=>{if(p)c.fillRect(i%size,Math.floor(i/size),1,1)});
}
const phases={stop:'确认障碍 · 制动',reverse:'倒车回路口 · 封边重算',enter:'涵洞入口 · 减速对中',
  settle:'中心停车 · 等待停稳',scan:'侧视识别',flip:'云台翻转 · 丢弃旧帧',reacquire:'恢复前视 · 重取道路'};
export function recon(ui){
  const {scene,root,$,aside,play,redraw,setView}=ui;
  const field=course(scene),{car,head}=field;
  const annotate=reconOverlay($('.arena'));
  let mode=0,s,look=.2,rate=1;
  aside.innerHTML=`<small>ROBOCUP　/　视觉巡逻仿真</small><h2>侦查机器人</h2>
    <div class="feature"><button data-event="scan">涵洞识别</button><button data-event="block">遇障绕行</button><button data-event="tunnel">穿隧道</button></div>
    <div class="row"><b>路障布置</b><span>切换后重新出发</span></div>
    ${choices('block',['三处','畅通','施工','禁入','栅栏'])}
    <div class="run-summary"></div>
    <div class="patrol-tags" aria-label="已读巡逻点">${Array.from({length:12},(_,i)=>'<span>'+(i+1)+'</span>').join('')}</div>
    <div class="telemetry"><strong class="phase"></strong><p class="decision"></p>
      <div class="pair"><figure><canvas width="64" height="64"></canvas>侧视取景</figure><figure><canvas width="64" height="64"></canvas>最近模板</figure></div>
      <b class="verdict"></b>
    </div>
    ${control('侧视遮挡',0,100,5,0,'occlusion')}
    <details open><summary>涵洞记录 · 按经过顺序</summary><p class="ledger"></p></details>
    <details><summary>识别与决策依据</summary>
      <p>前视以场景投影模拟检测框。障碍分数 ≥ 0.45、距离 ≤ 80 cm、横偏 ≤ 18 cm，接地点距路口至少 5 cm。连续 3 帧后倒回上个路口，按路程和转角重算。橙线显示接下来最多 5 段。</p>
      <p>涵洞入口距离 10～60 cm，横偏及航向误差分别不超过 10 cm、0.10 rad。停稳 2 秒后检查一侧，翻转等待 3 秒再查另一侧。每侧最多 10 秒，超时记为未确认。</p>
      <p>网页使用匿名轮廓图卡计算交并比。疑似人物优先，同类同号相似度 ≥ 0.50 连续 3 帧才确认。实车使用人脸与刀具模型，这里未加载权重。</p>
      <p>按赛题图 2～7 重建 3.2 × 4.4 m 场地。涵洞位置参考全景照补齐，图卡和封路顺序为示例。四段黑顶隧道只需通过，白色短涵洞才需停车。</p>
    </details>
    <div class="row"><b>俯视中心线</b><span>黄点前视 · 绿线预测</span></div>
    <canvas class="path-feed" width="600" height="330" aria-label="前视点和预测转向"></canvas>
    ${control('前视距离',12,46,1,20,'look')}
    <strong class="curve"></strong><p>在直道施加横向偏移。前视点越近，同样的偏移产生越大的曲率。角速度等于车速乘以曲率，路口停车转向时改用航向误差。</p>`;
  $('.local-controls').innerHTML='<button class="offset">横向偏移</button><button class="speed">1×</button>';
  $('.speed').onclick=e=>{rate=rate===8?1:rate*2;e.target.textContent=rate+'×'};
  $('.offset').onclick=()=>{
    if(s.done)reset();
    const {yaw,x,z}=segment(s.route[s.i],s.route[s.i+1]);
    // 车宽约 13 cm，20 cm 赛道里最多偏移 3 cm，连续点击不会把车推过挡板。
    if(Math.abs(Math.cos(yaw))>.5)s.x=x+.03*Math.cos(yaw);else s.z=z-.03*Math.sin(yaw);
    redraw();
  };
  function reset(){
    previousVisits=-1;
    s=startRun(mode===0?obstacles:mode===1?[]:[obstacles[mode-2]]);
    s.occlusion=+$('[data-input="occlusion"]').value/100;
    select(root,'block',mode);$('[data-event="block"]').disabled=mode===1;
    play(false);redraw();
  }
  root.querySelectorAll('[data-block]').forEach(b=>b.onclick=()=>{mode=+b.dataset.block;reset()});
  root.querySelectorAll('[data-event]').forEach(b=>b.onclick=()=>{
    reset();seekEvent(s,b.dataset.event,look);setView(1);play(true);
  });
  $('[data-input="look"]').oninput=e=>{look=+e.target.value/100;redraw()};
  $('[data-input="occlusion"]').oninput=e=>{s.occlusion=+e.target.value/100;redraw()};
  const pair=$('.pair'),canvases=pair.querySelectorAll('canvas');
  const tags=[...root.querySelectorAll('.patrol-tags span')];
  let previousSample,previousVisits=-1;
  function display(p){
    const road=!s.done&&segment(s.route[s.i],s.route[s.i+1]);
    const where=s.done?'巡逻结束 · 已归位':s.route[s.i]+' → '+s.route[s.i+1];
    const phase=s.done?'任务完成':s.turn?'路口对正':phases[s.phase]||
      (tunnels.has(road.id)?'无灯隧道 · 开启补光':s.front?s.front.kind+' · '+s.hits+'/3 帧':'前视循迹');
    setText($('.phase'),phase);
    if(previousVisits!==s.visits){
      previousVisits=s.visits;
      tags.forEach((el,i)=>el.classList.toggle('visited',s.visited.has(stops[i])));
    }
    setText($('.scene-tag'),'巡逻点　'+s.visits+' / 12');
    setText($('.hud-note'),s.done?where:where+'　'+phase);
    setText($('.run-summary'),'涵洞 '+s.records.size+'/8　隧道 '+s.crossed.size+'/4　封路 '+s.closed.size+'　'+s.clock.toFixed(1)+' s');
    const f=s.front,c=s.candidate;
    const inspecting=s.target?.kind==='涵洞';
    let note='车速 '+s.speed.toFixed(2)+' m/s　横偏 '+(p.lateral*100).toFixed(1)+' cm';
    if(s.done)note='返回出发区，已确认 '+[...s.records.values()].flatMap(r=>r.results).filter(r=>r!=='未确认').length+' / 16 个目标。';
    else if(s.phase==='reverse')note='倒退 '+(100*(road.length-p.remaining)).toFixed(1)+' cm 回到 '+s.route[s.i]+'，保留已完成的巡逻记录。';
    else if(inspecting&&s.phase!=='enter')note='H'+s.target.number+' · '+(s.side?'B 侧 180°':'A 侧 0°')+'　'+s.elapsed.toFixed(1)+' s　'+(s.phase==='scan'?'连续 '+(c?.hits||0)+'/3 帧':'');
    else if(f)note=f.kind+' · 检测时距离 '+(f.distance*100).toFixed(1)+' cm　分数 '+f.score.toFixed(2)+'　'+s.hits+'/3 帧';
    else if(!s.turn&&!tunnels.has(road.id)&&s.clock<.1)note='点上方任务可直接看车载过程，或按「出发」巡逻全场。';
    setText($('.decision'),note);
    pair.hidden=!inspecting||!s.sample;
    if(!pair.hidden&&s.sample!==previousSample){
      previousSample=s.sample;showMask(canvases[0],s.sample);showMask(canvases[1],c?.mask);
    }
    const candidate=s.phase==='scan'&&c?(c.reason||c.type+c.id+'号')+' · '+c.score.toFixed(2):'';
    setText($('.verdict'),inspecting?[...s.sides,candidate].filter(Boolean).join('　/　'):'');
    setText($('.ledger'),[...s.records.values()].map(r=>'H'+r.number+'　'+r.results.join('　·　')).join('\n')||'尚未完成双侧检查');
    setText($('.curve'),'κ = '+p.k.toFixed(2)+' m⁻¹　ω = '+(p.k*s.speed).toFixed(2)+' rad/s');
    setText($('[data-value="occlusion"]'),Math.round(s.occlusion*100)+' %');
    setText($('[data-value="look"]'),Math.round(look*100)+' cm');
    $('.offset').disabled=s.turn||s.phase!=='drive';
    pathDisplay($('.path-feed'),p);
  }
  reset();
  return {vehicle:car,reset,startLabel:'出发',ended:()=>s.done,
    overlay(camera){annotate(camera,s,ui.view)},
    update(dt){
      if(dt){drive(s,dt*rate,look);if(s.done)play(false)}
      field.update(s,ui.view);display(pursuit(s,look));return dt>0;
    },
    shot(view,aspect){
      if(view===1){
        if(['settle','flip','scan','reacquire'].includes(s.phase))
          return vehicleCamera(head,[.066,.162,0],[.108,.133,0],82);
        return vehicleCamera(car,[0,.125,.078],[0,.025,.55],77);
      }
      return {distance:(view===2?8.05:8.12)*Math.max(1,.9/aspect),pitch:.99,yaw:Math.PI+.13,focus:[0,0,view===2?.24:-.34]};
    }
  };
}
