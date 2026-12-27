import * as T from 'three';
import {viewedPrint,hall} from './gallery-layout.js';
import {ferrisLayout,toFerrisWorld} from './ferris-layout.js';
import {stations,hub,gallery,ferris} from '../data.js';
import {radar} from './radar.js';

// 地图与三维世界共享站点数据。鸟瞰中的标签用来前往该站，步行时则打开附近的展品。
export function worldHUD(markers,camera,open,travel){
  const $=sel=>document.querySelector(sel);
  const name=$('#location-name'),use=$('#use'),hud=$('#hud'),hint=$('#hint'),walkHint=hint.textContent;
  const flyLabel=$('#fly span:last-of-type');
  const forward=new T.Vector3();
  const coarse=matchMedia('(pointer:coarse)');
  const drawRadar=radar();
  let target=null,flying=false,photo;
  const read=p=>open(p===hub?'map':p.id,p===gallery?photo?.id:undefined);
  const labels=stations.map((p,i)=>{
    const button=document.createElement('button'),label=document.createElement('span');
    label.textContent=(i?i+'　':'')+p.site;button.append(label);
    button.onclick=()=>flying?travel(p.id):read(p);
    markers.append(button);
    return {p,button,point:new T.Vector3(),dist:0};
  });
  function interact(){
    if(target){read(target);return true}
    return false;
  }
  use.onclick=interact;
  function mouseMode(locked){
    // 在拒绝锁定的内嵌窗口中，提示单击只用来重试锁定；普通移动鼠标仍能转头。
    if(!flying)hint.textContent=walkHint.replace('鼠标转向',locked?'鼠标转向 · Esc 释放':'移动鼠标转向 · 单击锁定');
  }
  function flight(next){
    flying=next;hud.classList.toggle('flying',next);
    flyLabel.textContent=next?'返航':'航拍';
    hint.textContent=walkHint;
    use.hidden=true;target=null;
  }
  function pick(x,y){
    // 未锁定时可以点击屏幕上的实物。只检测展台和画框，避免对整座广场逐面求交。
    const ray=new T.Raycaster();
    ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera);
    const print=viewedPrint(camera.position,ray.ray.direction);
    if(print){open('gallery',print.id);return true}
    const point=new T.Vector3();
    const ferrisGate=toFerrisWorld(0,ferrisLayout.boardingZ);
    for(const {p,dist} of labels){
      const limit=p===ferris?11:10;
      if(dist>limit)continue;
      const box=p===ferris
        ?new T.Box3().setFromCenterAndSize(new T.Vector3(ferrisGate.x,1.4,ferrisGate.z),new T.Vector3(3.4,2.8,2.4))
        :new T.Box3().setFromCenterAndSize(new T.Vector3(p.x,p.height*.5,p.z),new T.Vector3(3.55,p.height,3.55));
      if(ray.ray.intersectBox(box,point)){read(p);return true}
    }
    return false;
  }
  // 先算投影和距离，近站优先。隐藏与更近标签重叠的远站，不能让被挡住的标签抢走互动。
  // 进馆后面朝任一面展墙都能交互，远方的浮标也不再穿墙。
  const posInHall=pos=>!flying&&pos.x>gallery.x-hall.front-.5&&Math.abs(pos.z)<hall.half;
  function update(w,h){
    camera.getWorldDirection(forward);
    const frame=flying?null:viewedPrint(camera.position,forward);
    const inside=posInHall(camera.position);
    forward.y=0;forward.normalize();
    if(!flying)drawRadar(camera.position,forward);
    const boxes=[],pos=camera.position,small=w<720;
    let next=null;
    for(const entry of labels){
      const {p,point}=entry;
      entry.dist=Math.hypot(p.x-pos.x,p.z-pos.z);
      point.set(p.x,flying?1:p.height,p.z).project(camera);
    }
    labels.sort((a,b)=>a.dist-b.dist);
    for(const {p,point,button,dist} of labels){
      const dot=((p.x-pos.x)*forward.x+(p.z-pos.z)*forward.z)/Math.max(dist,.01);
      const range=p===hub?6.5:p===gallery?10.5:p===ferris?9.4:9.6;
      const byPrint=p===gallery&&(inside||frame);
      // 摩天轮登舱台较近时，即使仰视轮体或贴近登舱口也允许直接触发乘坐提示。
      const nearFerris=p===ferris&&(dist<4.4||(dist<range&&dot>.3));
      if(!flying&&!next&&(byPrint||nearFerris||(p!==ferris&&dist<range&&dot>.45)))next=p;
      const x=w*(1+point.x)/2,y=h*(1-point.y)/2;
      const hideMarker=inside||(!flying&&p===gallery&&dist<11);
      const visible=!hideMarker&&Math.abs(point.z)<1&&x>(small?39:57)&&x<w-(small?39:57)&&y>(flying?45:small?99:128)&&y<h-35
        &&(flying||(!boxes.some(b=>Math.abs(b.x-x)<124&&Math.abs(b.y-y)<58)&&dist<73));
      if(button.hidden===visible)button.hidden=!visible;
      if(!visible)continue;
      boxes.push({x,y});
      button.classList.toggle('near',p===next);
      // 保留 0.1px 亚像素精度并走 GPU 合成层，避免高刷行走时浮标按整像素跳格抖动。
      const css=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,${flying?'-50%':'-100%'})`;
      if(button.style.transform!==css)button.style.transform=css;
    }
    if(next!==target||frame!==photo){
      photo=frame;
      target=next;use.hidden=!next;
      if(next){
        const action=next===hub?'打开导览':next===ferris?'乘坐摩天轮':next.short?'体验'+next.short:'进入'+next.site;
        const text=next===gallery&&frame?'欣赏「'+frame.title+'」':action;
        use.textContent=(coarse.matches?'':'E　')+text;
      }
    }
    const nearest=labels[0];
    const zone=flying?'航拍 · 云海列车':nearest.dist<12?nearest.p.site:
      Math.hypot(pos.x,pos.z)<20.6?hub.site:Math.hypot(pos.x,pos.z)>35?'环形步道':'云间长桥';
    if(name.textContent!==zone)name.textContent=zone;
  }
  return {update,interact,flight,pick,mouseMode};
}
