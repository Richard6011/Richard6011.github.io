import * as T from 'three';
import {Shapes} from '../../world/shapes.js';
import {studio,shadow,finishStage} from '../stage.js';
import {bones,probes} from './record.js';

export function motionStage(scene){
  studio(scene,2.4,0x0a1b2a);
  scene.fog=new T.FogExp2(0x0a1b2a,.095);
  const rim=new T.DirectionalLight(0x98ddff,1.7);
  rim.position.set(-2,1,-3);scene.add(rim);
  const s=new Shapes(scene);
  s.tube(0x113344,0,-.074,0,1.56,.127);
  s.tube(0x0d2534,0,-.008,0,1.28,.013);
  for(const r of [.47,.93,1.41])s.ring(r>1?0x43c9cb:0x29596c,0,-.001,0,r);
  for(let i=0;i<72;i++){
    const a=i*Math.PI/36;
    s.box(i%6?0x34768c:0x96e8f7,1.18*Math.sin(a),0,1.18*Math.cos(a),.011,.004,i%6?.035:.112,[0,a,0],true);
  }
  finishStage(s);
  const contact=[12,15].map(()=>{
    const group=new T.Group();shadow(group,.49,.72);scene.add(group);return group;
  });
  const selected=trail(scene,0xffc457),other=trail(scene,0x49e6ee);
  return (frames,f,probe,show)=>{
    contact.forEach((group,i)=>{
      const p=frames[f][i?15:12];group.position.set(p.x,0,p.z-.05);
      group.children[0].material.opacity=.98/(1+17*p.y);
    });
    selected(frames,f,probe,show);
    // 每组四路按左近、左远、右近、右远排列。胸部仅一条轨迹。
    const pair=probe<=0?0:(probe-1)%4<2?probe+2:probe-2;
    other(frames,f,pair,show&&probe!==0);
  };
}

// 轨迹按实际空间距离连接，起点和当前帧之间逐渐加粗。固定复用 49 段，
// 允许逐帧回退，切换录制和跳转时也只取该文件当前帧之前的骨点。
function trail(scene,color){
  const count=49,up=new T.Vector3(0,1,0),delta=new T.Vector3(),part=new T.Object3D();
  const mesh=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,8),
    new T.MeshBasicMaterial({transparent:true,opacity:.86,depthWrite:false}),count);
  mesh.frustumCulled=false;scene.add(mesh);
  const ink=new T.Color(color),faded=new T.Color(0x153247);
  for(let i=0;i<count;i++)mesh.setColorAt(i,ink.clone().lerp(faded,(i/count)**.75));
  return (frames,f,probe,show)=>{
    mesh.visible=show;
    if(!show)return;
    const end=bones[probes[probe]][1];
    mesh.count=Math.min(f,count);
    for(let i=0;i<mesh.count;i++){
      const a=frames[f-i][end],b=frames[f-i-1][end];
      const length=delta.subVectors(b,a).length(),r=.005*(1-i/count);
      part.position.lerpVectors(a,b,.5);
      if(length)part.quaternion.setFromUnitVectors(up,delta.normalize());
      part.scale.set(r,length?length+r:0,r);part.updateMatrix();
      mesh.setMatrixAt(i,part.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  };
}
