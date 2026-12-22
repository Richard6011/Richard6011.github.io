import { mountGallery } from './gallery/viewer.js';
import { locations, places, awards, notes, stations } from './data.js';
import { mountLab } from './lab.js';
import { icon } from './icons.js';

const heading=(en,zh)=>`<small>${en}</small><h2 id="panel-title">${zh}</h2>`;
export function createPanels({sync,goTo,home,project,fps,getGain,setGain}) {
  const dialog=document.querySelector('#drawer'),content=dialog.querySelector('#content');
  let cleanup;
  // 同步收起并在当前点击内恢复鼠标锁定。切换站点时直接进新位置，不在旧位置先锁一次。
  function close(after=()=>sync(true)){
    cleanup?.();cleanup=null;
    dialog.close();after();
  }
  dialog.querySelector('.close').onclick=()=>close();
  dialog.oncancel=e=>{e.preventDefault();close()};
  dialog.addEventListener('click',event=>{if(event.target===dialog)close()});
  function open(id,photo) {
    dialog.dataset.view=id;
    cleanup?.();cleanup=null;
    if(id==='gallery'){
      cleanup=mountGallery(content,photo);
    } else if(id==='awards') {
      content.innerHTML=heading('MILESTONES','荣誉记录')+`<div class="awards">${awards.map(([year,event,track,prize,sub])=>`
        <section><small>${year}</small><div><b>${event}</b><p>${track}</p></div><strong>${prize}${sub?'<br>'+sub:''}</strong></section>`).join('')}</div>`;
    } else if(id==='about') {
      content.innerHTML=heading('BEHIND THE JOURNEY','你好，我是 Levi。')+`<p class="intro">我喜欢给机器人做视觉。从楼牌、信号灯到路面和钢球，我关心的是机器人看见什么，以及它什么时候应该承认自己看不清。</p>
        <div class="about-pics"><figure><img src="./assets/snow.webp" alt="暖光雪花灯"><figcaption>工作台上 · 雪花灯</figcaption></figure><figure><img src="./assets/bay.webp" alt="揽月湾日落"><figcaption>比赛之外 · 揽月湾</figcaption></figure></div>
        <button class="secondary" data-enter="aic">试试我的视觉实验 ${icon('arrow')}</button>`;
    } else if(id==='map') {
      content.innerHTML=heading('STATION MAP','广场导览')+`<p>点站名直接到站，按 E 互动或看照片。按 T 搭乘环线，移动鼠标或滑动屏幕看窗外。<br>每组跳台的最高处藏着一颗星，落在台上就能收集。</p>
        <div class="floor">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="31" ry="32"/>
            ${locations.map(p=>`<line x1="50" y1="50" x2="${50+p.x*.785}" y2="${50+p.z*.826}"/>`).join('')}
          </svg>
          ${stations.map((p,i)=>`<button data-go="${p.id}" style="left:${50+p.x*.785}%;top:${50+p.z*.826}%">${i?i+' ':icon('pin')}${p.site}</button>`).join('')}
        </div>`;
    } else if(id==='pause'){
      content.innerHTML=heading('SKYBOUND EXPRESS'+(fps()?'　·　'+fps()+' FPS':''),'漫游暂停')+`
        <div class="pause-info">
          <p>WASD 移动　·　Shift 奔跑　·　空格跳跃或长按连跳<br>鼠标转向　·　E 互动　·　M 导览　·　F 鸟瞰　·　R 回广场<br>T 乘车 / 就近下车　·　N 切换时段　·　U 环境音</p>
          <label>视角灵敏度 <output>${getGain().toFixed(2)} ×</output>
            <input type="range" aria-label="视角灵敏度" min=".35" max="2.5" step=".05" value="${getGain()}">
          </label>
          <button class="secondary" id="next-time"></button>
          <button class="secondary" id="sound"></button>
          <button class="primary" id="resume">${icon('play')} 继续漫游</button>
          <button class="secondary" id="see-map">广场导览</button>
          <button class="secondary" id="leave">回到首页</button>
        </div>`;
      content.querySelector('input').oninput=ev=>{
        const value=ev.target.valueAsNumber;
        setGain(value);content.querySelector('output').textContent=value.toFixed(2)+' ×';
      };
      // 复用首页按钮，保证返回首页时图标和时段不会与广场不同步。
      const next=content.querySelector('#next-time'),sound=content.querySelector('#sound');
      const audio=document.querySelector('#audio');
      function refresh(){
        next.textContent='切换时段 · '+document.querySelector('#sky-name').textContent;
        sound.textContent=audio.title;sound.hidden=audio.hidden;
      }
      next.onclick=()=>{document.querySelector('.skies button:last-child').click();refresh()};
      sound.onclick=()=>{audio.click();refresh()};
      refresh();
      content.querySelector('#resume').onclick=()=>close();
      content.querySelector('#see-map').onclick=()=>open('map');
      content.querySelector('#leave').onclick=()=>close(home);
    } else {
      const place=places.find(p=>p.id===id)??places[0];
      content.innerHTML=heading('PROJECT ARCHIVE　/　'+place.tag,place.title)+`<div class="project-list">${places.map(p=>`<button data-project="${p.id}" aria-pressed="${place.id===p.id}">${p.short}</button>`).join('')}</div><div id="detail"></div>`;
      const detail=content.querySelector('#detail');
      if(place.id==='aic'){
        cleanup=mountLab(detail);
        detail.insertAdjacentHTML('beforeend','<p class="footnote">第八届全球校园人工智能算法精英大赛　·　智慧社区　·　全国总决赛一等奖</p>');
      }else {
        const note=notes[place.id];
        detail.innerHTML=`<div class="experiment note"><figure><img src="./assets/${place.id}.webp" alt="${note.alt}"><figcaption>${note.alt}</figcaption></figure>
        <article><small>团队项目 / 技术拆解</small><h3>${place.tip}</h3>${note.captions.map((c,i)=>`<details ${i===0?'open':''}><summary>0${i+1}　${c}</summary><p>${note.text[i]}</p></details>`).join('')}</article></div>`;
      }
    }
    content.querySelectorAll('[data-project]').forEach(b=>b.onclick=()=>open(b.dataset.project));
    content.querySelectorAll('[data-enter]').forEach(b=>b.onclick=()=>close(()=>project(b.dataset.enter)));
    content.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>close(()=>goTo(b.dataset.go)));
    if(!dialog.open)dialog.showModal();
    // 展馆初次挂载时弹窗仍隐藏，显示后才能准确定位底片条。
    content.querySelector('.contact-strip [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});
    content.scrollTop=0;sync();
  }
  return {open,isOpen:()=>dialog.open};
}
