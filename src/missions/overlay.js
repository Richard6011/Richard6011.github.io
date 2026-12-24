import * as T from 'three';
import {plates,towers} from './community.js';
import {face,counter} from './dials/station.js';
import {signalAt,facingBack} from './route.js';
import {matchBuilding} from '../logic.js';

// 屏幕标注取自赛台模型的位置，随车载相机运动，不把投影标记当作模型检测结果。
function targets(s,floor,temperature,humidity,record,center){
  const {key}=s.points[s.index],second=facingBack(s);
  if(record)return record.tracks.filter(t=>t.visible).map(t=>[
    1.61,t.down?.06:.12,t.z,.139,t.down?.115:.216,
    '#'+t.id+' '+(!t.confirmed?t.hits+'/6':t.pose===null?'待判':t.pose?'倒伏':'正常')
  ]);
  if(s.phase!=='hold')return [];
  const light=signalAt(s.clock,s.mode);
  const person=(x,z,n,side=false)=>Array.from({length:n},(_,i)=>{
    const v=(i-(n-1)/2)*.113;
    return [x+(side?0:v),.14,z-(side?v:0),.093,.231,'#'+(i+1)];
  });
  const plate=i=>[1.54,.115,1.702-i*.62,.211,.058,plates[i]];
  switch(key){
    case 0:case 1:return [[-.242,.519,-1.71,.63,.203,light]];
    case 2:return person(-1.087,-1.23,3);
    case 4:return person(-1.255,-1.044,2,true);
    case 5:return [s.branch?[-1.45,.31,-.51,.24,.24,'禁止左转']:[-1.71,.31,-.26,.24,.24,'禁止直行']];
    case 6:return second?person(-.948,-.608,3):person(-.851,-.952,3);
    case 8:return s.wait<1.1?person(-.56,.09,3,true):[[-.107,.519,1.237,.63,.203,light]];
    case 10:return [
      [counter.x,counter.y,counter.z,counter.w,counter.h,'235.1 kWh'],
      [face.x,face.y,face.z,face.r*2.11,face.r*2.11,(temperature??'—')+' ℃  '+(humidity??'—')+' %RH']
    ];
    case 12:return !floor?[]:[[-1.283,.096+(floor-1)*.084,1.01,.295,.066,'热区 · '+floor+' F']];
    case 13:return person(-1.192,.178,2,true);
    case 15:return [plate(0)];
    case 16:return second?Array.from({length:4},(_,i)=>[.651,.146,.82+i*.153,.139,.243,i%2?'闭':'开']):[plate(1)];
    case 17:case 18:{
      if(second)return key===17?[plate(2)]:[];
      // 第二次在路口复核中间楼，同时扫入其右侧的第三栋楼。
      const selected=key===17?[towers[matchBuilding(center).index]].filter(Boolean):towers.slice(1);
      return selected.flatMap(({name,count,z})=>[
        [.635,.583,z,.31,.08,name,true],...Array.from({length:count},(_,i)=>[
        .656,.092+(i*2+1)*.084,z-(i%2?-.077:.063),.059,.069,'Fire',true
      ])]);
    }
    default:return [];
  }
}

export function optics(root){
  const overlay=document.createElement('canvas');
  overlay.className='optics';root.querySelector('.arena').append(overlay);
  const c=overlay.getContext('2d');
  const p=new T.Vector3(),right=new T.Vector3();
  return (camera,s,view,floor,temperature,humidity,record,center)=>{
    const w=overlay.clientWidth,h=overlay.clientHeight;
    if(!w||!h)return;
    const coarse=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches;
    const ratio=Math.min(coarse?2:2.5,devicePixelRatio||1);
    const pw=Math.round(w*ratio),ph=Math.round(h*ratio);
    if(overlay.width!==pw||overlay.height!==ph){
      overlay.width=pw;overlay.height=ph;
    }
    // 使用 setTransform 而非累积 scale，避免窗口微调后产生坐标漂移或亚像素模糊。
    c.setTransform(ratio,0,0,ratio,0,0);
    c.clearRect(0,0,w,h);
    if(view===3)return;
    if(view!==1){
      // 旁观视角显示视锥、扫描线与实时车位，帮助找到小车实际观察的方向。
      function toScreen(a,r){
        p.set(s.x+r*Math.sin(s.yaw+a),.031,s.z+r*Math.cos(s.yaw+a)).project(camera);
        return [(p.x+1)*w/2,(1-p.y)*h/2];
      }
      const [x,y]=toScreen(0,0),r=s.phase==='hold'?.75:.47;
      c.fillStyle='#26ffe355';c.strokeStyle='#5bffde';c.lineWidth=1.25;
      c.beginPath();c.moveTo(x,y);
      for(let i=-10;i<=10;i++)c.lineTo(...toScreen(i*.053,r));
      c.closePath();c.fill();c.stroke();
      c.beginPath();c.arc(x,y,Math.min(w,h)*.046,0,Math.PI*2);c.stroke();
      c.beginPath();c.moveTo(x,y);c.lineTo(...toScreen(Math.sin(s.clock*6)*.52,r));c.stroke();return;
    }
    c.textAlign='left';c.font='bold 12px Consolas,"Microsoft YaHei"';c.fillStyle='#7dffe7';
    c.fillText(record?'REC  /  '+record.frame+' F':'CAM 01   /   投影标注',15,h-21);
    right.setFromMatrixColumn(camera.matrixWorld,0);
    // 取场景物料局部外框四角，逐个投影后求轴对齐框。屏幕外的目标与背向相机的点跳过。
    for(const [x,y,z,width,height,title,onFacade] of targets(s,floor,temperature,humidity,record,center)){
      const xs=[],ys=[];
      for(const a of [-1,1])for(const b of [-1,1]){
        // 楼牌贴在 X 固定的墙面。向相邻楼侧转时，四角的相机深度不同，不能按正视宽度画框。
        p.set(x,y+height*b/2,z);
        if(onFacade)p.z+=width*a/2;
        else p.addScaledVector(right,width*a/2);
        p.project(camera);
        if(p.z<-1||p.z>1)continue;
        xs.push(w*(p.x+1)/2);ys.push(h*(1-p.y)/2);
      }
      if(xs.length!==4)continue;
      const l=Math.min(...xs),top=Math.min(...ys),dx=Math.max(...xs)-l,dy=Math.max(...ys)-top;
      if(dx>w*1.5||dy>h*1.55)continue;
      const ink=title==='Fire'||title.includes('倒伏')?'#ffb239':'#5bffe1';
      c.strokeStyle=ink;c.lineWidth=1.4;c.strokeRect(l,top,dx,dy);
      const d=Math.min(13,dx*.31,dy*.31);c.lineWidth=3;
      for(const i of [0,1])for(const j of [0,1]){
        const ax=l+i*dx,ay=top+j*dy;
        c.beginPath();c.moveTo(ax+(1-2*i)*d,ay);c.lineTo(ax,ay);c.lineTo(ax,ay+(1-2*j)*d);c.stroke();
      }
      c.fillStyle=ink;c.fillRect(l,top-19,c.measureText(title).width+12,19);
      c.fillStyle='#092836';c.fillText(title,l+6,top-5);
    }
  };
}
