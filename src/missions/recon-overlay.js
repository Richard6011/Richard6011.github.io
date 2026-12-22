import * as T from 'three';
import {setText} from './stage.js';

// 用三维物料的四角投影标注前视候选。顶点必须在相机前方，避免驶过目标后框翻转到屏幕上。
export function reconOverlay(arena){
  const box=document.createElement('div'),title=document.createElement('span');
  box.className='detection';box.append(title);arena.append(box);
  const point=new T.Vector3();
  return (camera,s,view)=>{
    box.hidden=true;
    if(view!==1||!s.front)return;
    const side=['settle','scan','reacquire'].includes(s.phase);
    if(s.phase==='flip')return;
    const object=s.front.object;
    const gate=object.kind==='涵洞';
    const w=side?.053:gate?.272:object.kind==='栅栏'?.184:.134;
    const h=side?.053:gate?.221:object.kind==='栅栏'?.095:.125;
    const sn=Math.sin(object.yaw),cs=Math.cos(object.yaw);
    const sign=(s.route[s.i]===object.a?1:-1)*(s.side?-1:1);
    let l=1,t=1,r=0,b=0;
    for(const dx of [-w/2,w/2])for(const dy of [-h/2,h/2]){
      const x=side?.108*sign:dx,z=side?dx:gate?(s.route[s.i]===object.a?-.1:.1):0;
      point.set(object.x+x*cs+z*sn,(side?.133:h/2)+dy,object.z-x*sn+z*cs).project(camera);
      if(Math.abs(point.z)>1)return;
      const u=.5+.5*point.x,v=.5-.5*point.y;
      l=Math.min(l,u);t=Math.min(t,v);r=Math.max(r,u);b=Math.max(b,v);
    }
    if(l>=1||t>=1||r<=0||b<=0||r-l>1.18||b-t>1.25)return;
    const c=s.candidate,confirmed=side?c?.confirmed:s.hits===3;
    box.hidden=false;
    box.style.cssText='left:'+l*100+'%;top:'+t*100+'%;width:'+(r-l)*100+'%;height:'+(b-t)*100+'%;color:'+(confirmed?'#21ffb3':'#ffbd46');
    const label=!side?object.kind+' · '+s.hits+'/3':c?.confirmed?c.type+c.id+'号 · 3/3':
      s.phase==='settle'?'侧视 · 等待停稳':s.phase==='reacquire'?'未确认':c?.reason||'候选 · '+(c?.hits??0)+'/3';
    setText(title,label);
  };
}
