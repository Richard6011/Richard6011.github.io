import * as T from 'three';
import {steps} from './physics.js';
import {glowTexture} from './shapes.js';

// 每组最高一级台阶放一颗星，判定直接使用平台高度，避免隔墙、在地面或从空中掠过时误收集。
export const targets=steps.filter((_,i)=>i%3===2);
export function starAt(player){
  if(!player.ground)return -1;
  return targets.findIndex(t=>Math.abs(t.height-player.y)<.02&&Math.hypot(player.x-t.x,player.z-t.z)<=t.radius);
}

function makeStar(){
  const shape=new T.Shape();
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5,r=i%2?.212:.487;
    shape[i?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a));
  }
  shape.closePath();
  const geo=new T.ExtrudeGeometry(shape,{depth:.093,bevelThickness:.031,bevelSize:.026,bevelSegments:2});
  return new T.Mesh(geo,new T.MeshStandardMaterial({color:0xffd14e,emissive:0xd65700,emissiveIntensity:.48,metalness:.3,roughness:.33}));
}
export function starHunt(scene){
  const stars=targets.map(p=>{
    const star=makeStar();scene.add(star);star.position.set(p.x,p.height+1.13,p.z);return star;
  });
  const count=document.querySelector('#star-count');
  const pos=new T.BufferAttribute(new Float32Array(144*3),3);
  const geo=new T.BufferGeometry();geo.setAttribute('position',pos);
  const mat=new T.PointsMaterial({color:0xffdb53,map:glowTexture(),transparent:true,size:.374,depthWrite:false});
  const sparks=new T.Points(geo,mat);
  sparks.visible=false;sparks.frustumCulled=false;scene.add(sparks);
  const source=new T.Vector3();
  let elapsed=0,amount=0;
  function flash(){
    const finale=amount===targets.length,range=finale?13:3.7;
    mat.size=finale?.848:.38;mat.opacity=1-elapsed/(finale?3.8:1.53);
    if(mat.opacity<=0){sparks.visible=false;return}
    for(let i=0;i<pos.count;i++){
      const a=i*2.39996,r=(.4+Math.sin(i*45)*.21)*elapsed*range;
      pos.setXYZ(i,source.x+r*Math.sin(a),source.y+range*(.6+.37*Math.sin(i*33))*elapsed-3.8*elapsed**2,source.z+r*Math.cos(a));
    }
    pos.needsUpdate=true;
  }
  return (t,dt,player)=>{
    stars.forEach((star,i)=>{
      if(!star.visible)return;
      star.rotation.y=t*1.74+i;star.position.y=targets[i].height+1.14+.113*Math.sin(t*3+i);
    });
    if(sparks.visible){elapsed+=dt;flash()}
    if(!player)return;
    const i=starAt(player);
    if(i<0||!stars[i].visible)return;
    stars[i].visible=false;amount++;
    count.textContent=amount===targets.length?'★ 全部集齐':'★ '+amount+' / 6';
    if(dt>0){
      elapsed=0;source.copy(stars[i].position);sparks.visible=true;flash();
    }
  };
}
