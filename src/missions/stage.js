import * as T from 'three';
import {Shapes,glowTexture} from '../world/shapes.js';

// 固定赛台只烘焙一张阴影图，运动部件另用接触阴影，避免拖尾。
export function studio(scene,extent,background=0x132836,width=extent*1.53,depth=width){
  scene.background=new T.Color(background);
  scene.add(new T.HemisphereLight(0xe9f7ff,0xa0b2cc,1.74));
  const sun=new T.DirectionalLight(0xffedce,2.07);
  sun.position.set(extent*1.4,extent*2.4,extent*1.2);scene.add(sun);
  sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
  Object.assign(sun.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,near:.01,far:extent*7});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.0025*extent;sun.shadow.bias=-.0003;
  const grid=new T.GridHelper(extent*12,120,0x407088,0x254451);
  grid.position.y=-.17*extent;scene.add(grid);
  const pad=new Shapes(scene);
  pad.box(0x112836,0,-.094*extent,0,width,.11*extent,depth);
  pad.box(0x53c4d0,0,-.089*extent,0,width+.01,.009*extent,depth+.01,null,true);
  pad.finish();
}
export function decal(parent,text,{width,height,x=0,y=0,z=0,color='#e9feff',bg='',yaw=0,flat=false,size=86}){
  // 2× 分辨率绘制 3D 招牌与标字，配合 8× 各向异性过滤，斜视和近距离观看都不糊。
  const c=document.createElement('canvas');c.width=1024;c.height=256;
  const ctx=c.getContext('2d');
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+(size*2)+'px "Microsoft YaHei",Arial,sans-serif';
  ctx.fillStyle=color;ctx.fillText(text,512,136,982);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  const tag=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  tag.position.set(x,y,z);tag.rotation.set(flat?-Math.PI/2:0,yaw,0,'YXZ');parent.add(tag);
  return tag;
}
export function shadow(parent,width,depth,y=.002){
  const mesh=new T.Mesh(new T.PlaneGeometry(width,depth),new T.MeshBasicMaterial({
    map:glowTexture(),color:0x020514,transparent:true,depthWrite:false,opacity:.95}));
  mesh.rotation.x=-Math.PI/2;mesh.position.y=y;parent.add(mesh);
}
export function finishStage(s){
  const result=s.finish(true);
  result.traverse(m=>{if(m.isMesh)m.receiveShadow=true});
  return result;
}
export const radians=Math.PI/180;
export function vehicleCamera(group,origin,target,fov=68){
  group.updateWorldMatrix(true,false);
  return {eye:group.localToWorld(new T.Vector3(...origin)),look:group.localToWorld(new T.Vector3(...target)),fov};
}
// 仅当文字变化时访问 DOM，避免每帧重排影响主画面。
export function setText(el,str){if(el.textContent!==str)el.textContent=str}
export function control(label,min,max,step,value,key){
  return `<label>${label}<output data-value="${key}"></output><input type="range" data-input="${key}" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
}
export const choices=(key,options)=>`<div class="choices">${options.map((v,i)=>`<button data-${key}="${i}">${v}</button>`).join('')}</div>`;
export function select(root,key,index){
  root.querySelectorAll('[data-'+key+']').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
}
