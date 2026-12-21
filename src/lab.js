import { signs, fires, matchBuilding, classifyLight, confirmFrame, route } from './logic.js';
import { icon } from './icons.js';

// 页面切换实验时统一回收上一个演示的定时器，防止关掉弹窗后继续播放。
export function mountLab(root, index=0) {
  const experiments=[fireDemo,lightDemo,routeDemo];
  root.innerHTML=`<div class="roles"><span>我的工作</span> 模型训练、全部视觉后处理 <i></i><span>团队协作</span> 导航、建图</div>
  <div class="tabs" aria-label="AIC 实验">${['楼宇火点','信号灯判定','巡逻路线'].map((s,i)=>`<button data-tab="${i}">${s}</button>`).join('')}</div>
  <div class="experiment"></div>`;
  const tabs=[...root.querySelectorAll('.tabs button')];
  let dispose;
  const choose=i=>{
    dispose?.();
    tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    dispose=experiments[i](root.querySelector('.experiment'));
  };
  tabs.forEach((b,i)=>b.onclick=()=>choose(i));choose(index);
  return ()=>dispose?.();
}

function fireDemo(root) {
  const rect=([x,y,r,b],kind)=>`<rect x="${x}" y="${y}" width="${r-x}" height="${b-y}" rx="7" class="${kind}"/>`;
  root.innerHTML=`<div>
    <figure class="frame">
      <img src="./assets/aic.jpg" width="1280" height="1024" alt="比赛测试帧，两栋楼各贴有三个火点">
      <svg viewBox="0 0 1280 1024" aria-hidden="true">${signs.map(s=>rect(s.box,'sign')).join('')}${fires.map(f=>rect(f,'fire')).join('')}<path d="M0 0V1024" stroke-dasharray="15 13" stroke-width="4" stroke="#fff"/></svg>
    </figure>
    <div class="caption">测试帧 169 · 人工标框演示 · 未运行模型</div>
    <label>取景中心 <output></output><input type="range" min="15" max="85" value="32" aria-label="取景中心"></label>
  </div><article>
    <small>01 / VISION</small><h3>隔壁楼的火点，算谁的？</h3>
    <p>左右拖动取景中心。青框圈住楼名，橙框只标出属于目标楼的火点。试着把白线停在两栋楼中间。</p>
    <div class="result" aria-live="polite"></div>
    <details open><summary>从模型训练到归楼</summary>
    <p>训练 YOLO11n 时把楼牌和火点分成 Name、Fire 两类，输入尺寸为 640。板端用 RKNN 推理，再由 OCR 读取楼名。</p>
    <p>比较两块楼牌与取景中心的水平距离。若差值小于画面宽度的 3.5%，暂缓播报。确定主楼后，再按楼牌高度和火点的相对位置归楼。</p></details>
  </article>`;
  const input=root.querySelector('input');
  const draw=()=>{
    const anchor=Number(input.value)/100;
    const {index,hits}=matchBuilding(anchor);
    root.querySelector('output').textContent=input.value+'%';
    root.querySelector('path').setAttribute('transform',`translate(${anchor*1280}, 0)`);
    root.querySelectorAll('.sign').forEach((el,i)=>el.classList.toggle('lit',index===i));
    root.querySelectorAll('.fire').forEach((el,i)=>el.classList.toggle('lit',!!hits[i]));
    root.querySelector('.result').textContent=index===-1?'目标不明确 · 暂不播报':`${signs[index].name}　·　${hits.filter(Boolean).length} 个火点`;
  };
  input.oninput=draw;draw();
}

function lightDemo(root){
  // 手动控制三个灯位的亮度和绿灯色相证据，让“强反光”能与正常绿灯作同输入对比。
  const presets={'正常绿灯':[16,22,86,12],'白色反光':[16,22,86,1],'红灯':[87,20,12,0],'熄灯':[14,16,15,0]};
  root.innerHTML=`<div><div class="lights">${['#ff6c65','#ffcc59','#68ffbc'].map(c=>`<i style="--light:${c}"></i>`).join('')}</div>
    <div class="caption">灯板示意 · 模拟输入 · 本地执行判定规则</div>
    <div class="presets">${Object.keys(presets).map(s=>`<button>${s}</button>`).join('')}</div>
    ${['红灯位亮度','黄灯位亮度','绿灯位亮度','最大绿色连通域占比'].map((name,i)=>`<label>${name}<output></output><input type="range" min="0" max="${i===3?20:100}" aria-label="${name}"/></label>`).join('')}
  </div><article><small>02 / COLOR</small><h3>亮着的，一定是绿灯吗？</h3>
    <p>在「正常绿灯」和「白色反光」之间切换。亮度相同，但能证明是绿色的区域大小不同。</p>
    <div class="result" aria-live="polite"></div><p id="explain"></p>
    <details open><summary>为什么要再等一帧？</summary>
    <p>YOLO 先截出灯板，再比较三个灯位中央椭圆内的 HSV 亮度。最亮处至少达到 30%，还要领先第二名 23 个百分点。</p>
    <p>绿灯多一道检查，最大绿色连通域至少占 2%。连续两帧同色才确认，断流超过 1.5 秒重新计数。</p></details>
  </article>`;
  const inputs=[...root.querySelectorAll('input')];
  let timer;
  function evaluate(){
    clearTimeout(timer);
    const values=inputs.map(x=>Number(x.value));
    root.querySelectorAll('output').forEach((out,i)=>out.textContent=values[i]+'%');
    root.querySelectorAll('.lights i').forEach((lamp,i)=>{
      lamp.style.opacity=.1+.009*values[i];
      lamp.style.setProperty('--fill',i===2 && values[3]<2?'#f3f7ff':'var(--light)');
    });
    const {label,reason}=classifyLight(values.slice(0,3),values[3]);
    const result=root.querySelector('.result');
    root.querySelector('#explain').textContent=reason;
    const first=confirmFrame(null,label,0);
    result.textContent=label==='未知'?'结果未知 · 撤销旧判断':label+' · 第 1 帧，等待确认';
    if(label!=='未知')timer=setTimeout(()=>{
      if(confirmFrame(first,label,500).confirmed)result.textContent=label+' · 连续 2 帧确认';
    },500);
  }
  function preset(name){inputs.forEach((el,i)=>el.value=presets[name][i]);evaluate()}
  root.querySelectorAll('.presets button').forEach(el=>el.onclick=()=>preset(el.textContent));
  inputs.forEach(el=>el.oninput=evaluate);preset('正常绿灯');
  return ()=>clearTimeout(timer);
}

function routeDemo(root){
  // 图上的纵轴朝上，保持与 A 路线记录一致。整个折线始终依据航点坐标生成。
  const pts=route.map(([x,y])=>[36+x*92,350-y*92]);
  root.innerHTML=`<div><svg class="route" viewBox="0 0 385 385" role="img" aria-label="A 路线规划图">
    <polyline points="${pts.join(' ')}" fill="none" stroke="#3f6078" stroke-width="4"/>
    <polyline class="visited" fill="none" stroke="var(--accent)" stroke-width="4"/>
    ${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#bcdaeb"/>`).join('')}
    ${[0,1,5,8,10,12,15,18].map(i=>`<text x="${pts[i][0]}" y="${pts[i][1]-12}" text-anchor="middle" font-size="12" fill="#e0ecf6">${i?'P'+i:'HOME'}</text>`).join('')}
    <circle class="current" r="9" fill="var(--accent)" stroke="#fff" stroke-width="3"/>
    </svg><div class="player"><button class="round" aria-label="播放路线">${icon('play')}</button><input type="range" min="0" max="20" value="1" aria-label="当前航点"></div>
    <div class="caption">A 路线 · 按配置绘制 · 非实车轨迹</div></div>
    <article><small>03 / NAVIGATION</small><h3>一条路线，二十个航点。</h3>
    <p>拖动进度条或播放路线，看团队怎样把视觉任务分配到每个停靠点。</p>
    <div class="result"></div><p class="coords"></p>
    <details open><summary>视觉与导航如何配合？</summary><p>队友完成建图与导航。我负责模型训练和视觉后处理。机器人到达指定航点后，程序按任务调用相机和对应的识别模块。</p><p>例如 P1 判断交通灯，P10 读取仪表，P18 至 P19 之间录制视频，停车后再统计电动车。</p></details>
    </article>`;
  const input=root.querySelector('input'),btn=root.querySelector('button');
  let timer;
  function draw(){
    const i=Number(input.value);
    root.querySelector('.current').setAttribute('transform',`translate(${pts[i]})`);
    root.querySelector('.visited').setAttribute('points',pts.slice(0,i+1).join(' '));
    root.querySelector('.result').textContent=`${i?'P'+i:'HOME'}　·　${route[i][2]}`;
    root.querySelector('.coords').textContent=`X = ${route[i][0].toFixed(3)} m　 Y = ${route[i][1].toFixed(3)} m`;
  }
  function stop(){clearInterval(timer);timer=null;btn.innerHTML=icon('play');btn.setAttribute('aria-label','播放路线')}
  btn.onclick=()=>{
    if(timer)return stop();
    if(+input.value===20){input.value=0;draw()}
    btn.innerHTML=icon('pause');btn.setAttribute('aria-label','暂停路线');
    timer=setInterval(()=>{input.stepUp();draw();if(+input.value===20)stop()},850);
  };
  input.oninput=()=>{stop();draw()};draw();
  return stop;
}
