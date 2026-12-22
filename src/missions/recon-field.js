import * as T from 'three';
import {Shapes,random} from '../world/shapes.js';
import {decal,studio,shadow,finishStage} from './stage.js';
import {nodes,edges,segment,stops,lane,tunnels,culverts,obstacles} from './course.js';
import {cardMask,size} from './inspection.js';
import {scout} from './vehicles.js';

const white=0xfcfaf1,ink=0x182c39,half=lane/2;
function roadbed(scene,s,labels){
  s.box(0x176f53,0,-.071,0,3.34,.106,4.54);
  // 每个路口只铺一块地板。只封闭没有相邻路段的边，消除原先重复地面闪烁和外沿缺口。
  for(const [id,[x,z]] of Object.entries(nodes)){
    s.box(white,x,-.009,z,lane,.018,lane);
    const adjacent=edges.filter(e=>e.includes(id)).map(e=>nodes[e.find(n=>n!==id)]);
    for(const [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1]]){
      if(adjacent.some(([a,b])=>(a-x)*dx+(b-z)*dz>.01))continue;
      s.box(white,x+.104*dx,.025,z+.104*dz,dx?.008:.217,.05,dz?.008:.217);
    }
  }
  for(const [a,b] of edges){
    const {x,z,length,id}=segment(a,b);
    const horizontal=nodes[a][1]===nodes[b][1];
    s.box(white,x,-.009,z,horizontal?length-lane:lane,.018,horizontal?lane:length-lane);
    for(const k of [-1,1]){
      s.box(white,x+(horizontal?0:k*.104),.025,z+(horizontal?k*.104:0),horizontal?length-lane:.008,.05,horizontal?.008:length-lane);
    }
    if(!tunnels.has(id))continue;
    // 四段黑顶隧道横跨中央草坪，内部没有固定照明。叠加深色内衬以模拟遮光。
    for(const k of [-1,1]){
      s.box(white,x,.106,z+k*.115,.8,.212,.014);
      s.box(0x293442,x,.108,z+k*.107,.79,.206,.002);
    }
    s.box(0x36404b,x,.215,z,.8,.018,.244);
    s.box(0x69737e,x,.0006,z,.79,.001,.199);
    for(const k of [-1,1])s.box(white,x+k*.397,.214,z,.012,.022,.244);
    labels.push(decal(scene,'T0'+(Number(a[0])-1),{x,z,y:.225,yaw:Math.PI,width:.42,height:.11,flat:true}));
  }
  const rand=random(103);
  for(let row=0;row<4;row++)for(let col=-1;col<=1;col++){
    if(row===0&&col)continue;
    const x=col,z=-1.4+row;
    s.box(0x538c39,x,-.004,z,.784,.036,.784);
    for(let i=0;i<470;i++)s.box(i%2?0x719e42:0x417c36,x+(rand()-.5)*.77,.015,z+(rand()-.5)*.77,.008,.005,.018,[0,rand()*3,0]);
  }
  stops.forEach((n,i)=>{
    const [x,z]=nodes[n];
    s.tube(0x12555e,x,.001,z,.077,.002);
    labels.push(decal(scene,String(i+1).padStart(2,'0'),{x,y:.003,z,width:.332,height:.107,flat:true,yaw:Math.PI}));
  });
}

// 纸卡朝洞内放置，侧摄转过去能直接看见用于匹配的轮廓，正常行驶时从前摄看过去只见洞口。
function gate(scene,g){
  const s=new Shapes(scene);
  s.node.position.set(g.x,0,g.z);s.node.rotation.y=g.yaw;
  g.cards.forEach((card,i)=>{
    const sign=i?-1:1;
    s.box(white,.118*sign,.105,0,.018,.21,.2);
    const pixels=cardMask(card),data=new Uint8Array(size*size*4);
    for(let j=0;j<pixels.length;j++)data.set(pixels[j]?[19,42,62,255]:[255,249,227,255],j*4);
    const map=new T.DataTexture(data,size,size);
    map.colorSpace=T.SRGBColorSpace;map.flipY=true;map.needsUpdate=true;
    const print=new T.Mesh(new T.PlaneGeometry(.053,.053),new T.MeshBasicMaterial({map}));
    print.rotation.y=-sign*Math.PI/2;print.position.set(.108*sign,.133,0);s.node.add(print);
  });
  s.box(0xe7ece9,0,.212,0,.272,.018,.2);
  const label=decal(s.node,'H'+g.number,{width:.26,height:.11,y:.222,flat:true,bg:'#166e76',yaw:Math.PI-g.yaw});
  finishStage(s);
  return label;
}
function barrier(scene,obj){
  const s=new Shapes(scene);
  s.node.position.set(obj.x,0,obj.z);s.node.rotation.y=obj.yaw;
  if(obj.kind==='栅栏'){
    for(let j=-3;j<4;j++){
      s.box(0x884629,j*.024,.042,0,.016,.084,.014);
      s.cone(0xc37e49,j*.024,.091,0,.012,.016);
    }
    for(const k of [-1,1])s.box(0xe3a669,0,.04+k*.021,.009,.18,.012,.008);
  }else{
    const stop=obj.kind==='禁入牌';
    for(const k of [-1,1]){
      s.box(stop?ink:0xfdb432,0,.062,k*.023,.134,.125,.009,[k*-.39,0,0]);
      decal(s.node,stop?'禁止通行':'前方施工',{y:.067,z:k*.033,width:.13,height:.043,
        yaw:k>0?0:Math.PI,bg:stop?'#bd321b':'#ffce4e',color:stop?'white':'#23190a'}).rotateX(-.39);
    }
  }
  return s.finish();
}

export function course(scene){
  studio(scene,3,0x122935,3.35,4.55);
  const s=new Shapes(scene),labels=[];roadbed(scene,s,labels);finishStage(s);
  const gates=culverts.map(g=>gate(scene,g)),blocks=obstacles.map(o=>barrier(scene,o));
  // 从上方看时车会被顶板完全遮住，橙色圆环始终投在车顶上方，车载镜头中隐藏。
  const marker=new T.Mesh(new T.RingGeometry(.11,.125,48),new T.MeshBasicMaterial({color:0xff762e,side:T.DoubleSide}));
  marker.rotation.x=-Math.PI/2;scene.add(marker);
  const {car,head}=scout(scene);
  // 遮挡条与模板取样使用同一比例，切换侧视端点后重新贴合相应墙面。
  const cover=new T.Mesh(new T.PlaneGeometry(.053,.053),new T.MeshBasicMaterial({color:0x283748,side:T.DoubleSide}));
  scene.add(cover);shadow(car,.24,.26);
  const path=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xde6220}));
  scene.add(path);
  const lamp=new T.SpotLight(0xfff6d2,0,1.7,.56,.54);
  lamp.position.set(0,.052,.071);lamp.target.position.set(0,.003,.43);
  car.add(lamp,lamp.target);
  car.userData.head=head;
  let lastRoute,lastView;
  function update(run,view){
    if(lastView!==view){
      lastView=view;
      // 俯视遵循赛题图的起点朝上，旁观遵循现场照片的起点朝下。
      const yaw=view===2?0:Math.PI;
      labels.forEach(tag=>tag.rotation.y=yaw);
      gates.forEach((tag,i)=>tag.rotation.y=yaw-culverts[i].yaw);
    }
    cover.visible=run.occlusion>0&&run.target?.kind==='涵洞'&&['settle','flip','scan','reacquire'].includes(run.phase);
    if(cover.visible){
      const gate=run.target;
      const sign=(run.route[run.i]===gate.a?1:-1)*(run.side?-1:1);
      const x=.1075*sign,z=.0265*(run.occlusion-1)*sign;
      const sn=Math.sin(gate.yaw),cs=Math.cos(gate.yaw);
      cover.position.set(gate.x+x*cs+z*sn,.133,gate.z-x*sn+z*cs);
      cover.rotation.y=gate.yaw-sign*Math.PI/2;
      cover.scale.x=run.occlusion;
    }
    marker.visible=view===0||view===2;
    marker.position.set(run.x,.24,run.z);
    if(lastRoute!==run.route){
      lastRoute=run.route;
      blocks.forEach((m,i)=>m.visible=run.objects.includes(obstacles[i]));
      path.geometry.dispose();
      path.geometry=new T.BufferGeometry().setFromPoints(run.route.map(n=>new T.Vector3(nodes[n][0],.004,nodes[n][1])));
    }
    path.geometry.setDrawRange(run.i,Math.min(6,run.route.length-run.i));
    path.visible=view!==1;
    const onTunnel=!run.done&&tunnels.has(segment(run.route[run.i],run.route[run.i+1]).id);
    lamp.intensity=onTunnel?.14:0;
    gates.forEach((label,i)=>{
      const record=run.records.get(culverts[i].id);
      label.material.color.set(!record?0xffffff:record.results.includes('未确认')?0xff6e99:0x75ff83);
    });
    car.position.set(run.x,.004,run.z);car.rotation.y=run.yaw;
    // 翻转用去前 0.8 秒，剩余时间等待舵机稳定，识别期间保持端点不动。
    const progress=run.phase==='flip'?Math.min(1,run.elapsed/.8):1;
    head.rotation.y=Math.PI*(run.side?progress:1-progress);
  }
  return {car,head,update};
}
