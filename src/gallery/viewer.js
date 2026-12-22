import {icon} from '../icons.js';
import {albums,locatePhoto} from './catalog.js';

const number=n=>String(n).padStart(2,'0');
const url=id=>'./assets/gallery/'+id+'.webp';

// 大图、底片条和墙上的画框共用相同的照片编号。沿用主面板的暂停、返回和焦点管理。
export function mountGallery(content,id){
  const dialog=content.closest('dialog');
  let {album,index}=locatePhoto(id);
  content.innerHTML=`
    <img class="photo-light" alt="">
    <div class="gallery-bar">
      <h2 id="panel-title">${icon('aperture')}摄影馆</h2>
      <div class="albums" role="group" aria-label="选择相册">
        ${albums.map(a=>`<button>${a.name}<sup>${number(a.photos.length)}</sup></button>`).join('')}
      </div>
    </div>
    <div class="light-table">
      <button class="photo-main" aria-label="放大照片"><img draggable="false" alt=""></button>
      <button class="detail-zoom" aria-label="放大两倍" aria-pressed="false">2×</button>
      <button class="round previous" aria-label="上一张">${icon('left')}</button>
      <button class="round next" aria-label="下一张">${icon('right')}</button>
    </div>
    <div class="photo-info">
      <span class="frame-index"></span>
      <div class="photo-copy" aria-live="polite" aria-atomic="true"><b></b><span></span></div>
      <button class="round slide" aria-label="自动放映"></button>
      <button class="round enlarge" aria-label="放大照片">${icon('expand')}</button>
    </div>
    <div class="contact-strip" role="group" aria-label="照片缩略图"></div>`;
  const $=selector=>content.querySelector(selector);
  const strip=$('.contact-strip'),main=$('.photo-main'),photo=$('.photo-main img');
  const slide=$('.slide'),enlarge=$('.enlarge');
  const tabs=[...content.querySelectorAll('.albums button')];
  const detail=$('.detail-zoom');
  let timer=0,start=null,last=null,offsetX=0,offsetY=0;
  function magnify(on){
    detail.ariaPressed=String(on);
    detail.textContent=on?'1×':'2×';
    detail.ariaLabel=on?'恢复完整画面':'放大两倍';
    dialog.classList.toggle('detail-print',on);
    offsetX=offsetY=0;photo.style.transform='';
  }
  const magnified=()=>dialog.classList.contains('detail-print');
  // 拖完大图立即点倍率键时，同样要兼容未合成 click 的触屏。
  detail.onpointerup=e=>{if(e.isPrimary&&e.button===0)magnify(!magnified())};
  detail.onclick=e=>{if(e.detail===0)magnify(!magnified())};
  // 放大后只让超出可视区域的部分平移，限制到画幅边缘，防止把照片拖丢。
  function pan(dx,dy){
    const w=main.clientWidth,h=main.clientHeight;
    const ratio=Math.min(w/photo.naturalWidth,h/photo.naturalHeight);
    const limit=(delta,n,size)=>Math.sign(delta)*Math.min(Math.abs(delta),Math.max(0,ratio*n-size/2));
    offsetX=limit(offsetX+dx,photo.naturalWidth,w);
    offsetY=limit(offsetY+dy,photo.naturalHeight,h);
    photo.style.transform='translate('+offsetX+'px,'+offsetY+'px) scale(2)';
  }
  function playback(play){
    clearInterval(timer);
    timer=play?setInterval(()=>{if(!document.hidden)show(index+1)},4800):0;
    slide.innerHTML=icon(play?'pause':'play');
    slide.title=slide.ariaLabel=play?'暂停放映':'自动放映';
    slide.ariaPressed=String(play);
  }
  function show(n){
    magnify(false);
    const list=albums[album].photos;
    index=(n+list.length)%list.length;
    const [key,title,caption]=list[index];
    photo.alt=title+' · '+caption;photo.src=$('.photo-light').src=url(key);
    $('.photo-copy b').textContent=title;
    $('.photo-copy span').textContent=caption;
    $('.frame-index').innerHTML='<b>'+number(index+1)+'</b> / '+number(list.length);
    const current=strip.children[index];
    for(const item of strip.children)item.ariaPressed=String(item===current);
    // 仅移动底片条，避免 scrollIntoView 把整个弹窗滚出屏幕。
    strip.scrollLeft+=current.getBoundingClientRect().left-strip.getBoundingClientRect().left
      -(strip.clientWidth-current.clientWidth)/2;
  }
  function select(a,n=0){
    album=a;
    tabs.forEach((tab,i)=>tab.ariaPressed=String(i===a));
    strip.innerHTML=albums[a].photos.map(([key,title])=>
      `<button aria-label="${title}"><img src="${url(key)}" alt=""></button>`).join('');
    playback(false);show(n);
  }
  function step(delta){
    playback(false);show(index+delta);
  }
  function zoom(on){
    playback(false);
    dialog.classList.toggle('large-print',on);
    enlarge.innerHTML=icon(on?'shrink':'expand');
    main.ariaLabel=enlarge.title=enlarge.ariaLabel=on?'缩回照片':'放大照片';
    main.focus({preventScroll:true});
    if(!on)show(index);
  }
  const zoomed=()=>dialog.classList.contains('large-print');
  tabs.forEach((button,i)=>button.onclick=()=>select(i));
  strip.onclick=e=>{
    const thumb=e.target.closest('button');
    if(thumb){playback(false);show([...strip.children].indexOf(thumb))}
  };
  slide.onclick=()=>playback(!timer);
  enlarge.onclick=()=>zoom(!zoomed());
  $('.previous').onclick=()=>step(-1);
  $('.next').onclick=()=>step(1);
  // 分开处理横滑和轻点。移动端保留浏览器双指缩放，便于查看合照细节。
  main.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    start=e;last=null;
    main.setPointerCapture(e.pointerId);
  };
  main.onpointermove=e=>{
    if(!magnified()||start?.pointerId!==e.pointerId||!photo.naturalWidth)return;
    const previous=last??start;
    pan(e.clientX-previous.clientX,e.clientY-previous.clientY);
    last=e;
  };
  main.onpointercancel=()=>{start=null};
  main.onpointerup=e=>{
    if(start?.pointerId!==e.pointerId)return;
    const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY;
    start=null;
    if(Math.hypot(dx,dy)<12)tapPhoto();
    else if(!magnified()&&Math.abs(dx)>Math.max(38,Math.abs(dy)*1.3))step(dx<0?1:-1);
  };
  function tapPhoto(){
    if(magnified())magnify(false);
    else zoom(!zoomed());
  }
  // 滑动后触屏可能只派发 pointerup，统一在此结束手势。保留键盘和读屏软件的点击。
  main.onclick=e=>{if(e.detail===0)tapPhoto()};
  function key(e){
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
    }else if(e.key==='Escape'&&zoomed()){
      // 首次 Esc 退出大图，第二次才离开展馆，避免误触后直接恢复鼠标锁定。
      e.preventDefault();zoom(false);
    }
  }
  document.addEventListener('keydown',key);
  select(album,index);
  return ()=>{
    clearInterval(timer);dialog.classList.remove('large-print','detail-print');
    document.removeEventListener('keydown',key);
    content.replaceChildren();
  };
}
