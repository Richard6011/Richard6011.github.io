import { profile } from './profile.js';
import { mountGallery } from './gallery/viewer.js';
import { locations, places, awards, notes, stations, ferris } from './data.js';
import { mountLab } from './lab.js';
import { icon } from './icons.js';

const heading=(en,zh)=>`<small>${en}</small><h2 id="panel-title">${zh}</h2>`;
export function createPanels({sync,goTo,home,project,fly,fps,getGain,setGain}) {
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
      content.innerHTML=profile();
    } else if(id==='map') {
      // 摩天轮在东北外圈，按钮略向右外移避免窄屏手机上与「1 智慧社区」相互压挡。
      const mapPos=p=>p===ferris?{x:77,y:14}:{x:50+p.x*.785,y:50+p.z*.826};
      const fDist=Math.hypot(ferris.x,ferris.z);
      const fRing={x:50+ferris.x*38/fDist*.785,y:50+ferris.z*38/fDist*.826};
      const fEnd=mapPos(ferris);
      content.innerHTML=heading('STATION MAP','广场导览')+`<p>点站名直接到站，按 E 互动、看照片或乘坐摩天轮。按 F 开启无人机航拍，按 T 搭乘环线。<br>每组跳台的最高处藏着一颗星，落在台上就能收集。</p>
        <div class="map-actions">
          <button type="button" class="primary" id="start-aerial">${icon('expand')} 无人机航拍</button>
        </div>
        <div class="floor">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="31" ry="32"/>
            ${locations.map(p=>`<line x1="50" y1="50" x2="${50+p.x*.785}" y2="${50+p.z*.826}"/>`).join('')}
            <line x1="${fRing.x.toFixed(1)}" y1="${fRing.y.toFixed(1)}" x2="${fEnd.x}" y2="${fEnd.y}" stroke-dasharray="1.8 1.2"/>
          </svg>
          ${stations.map((p,i)=>{const pos=mapPos(p);return `<button data-go="${p.id}" style="left:${pos.x}%;top:${pos.y}%">${i?i+' ':icon('pin')}${p.site}</button>`}).join('')}
        </div>`;
      content.querySelector('#start-aerial').onclick=()=>close(()=>fly?.());
    } else if(id==='pause'){
      content.innerHTML=heading('SKYBOUND EXPRESS'+(fps()?'　·　'+fps()+' FPS':''),'漫游暂停')+`
        <div class="pause-info">
          <p>WASD 移动　·　Shift 奔跑　·　空格跳跃或长按连跳<br>鼠标转向　·　E 互动　·　M 导览　·　F 航拍　·　R 回广场<br>T 乘车 / 就近下车　·　N 切换时段　·　U 环境音</p>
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
    content.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>open('gallery',b.dataset.photo));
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
