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
  // 轨迹回看约 0.83 秒。靠近当前帧的线段更亮，回到首帧时清空旧段。
  const n=50,geo=new T.BufferGeometry(),path=new T.BufferAttribute(new Float32Array(3*n),3);
  const colors=new T.BufferAttribute(new Float32Array(3*n),3);
  for(let i=0;i<n;i++)new T.Color(0xffc756).lerp(new T.Color(0x183749),i/(n-1)).toArray(colors.array,3*i);
  geo.setAttribute('position',path);geo.setAttribute('color',colors);
  const trail=new T.Line(geo,new T.LineBasicMaterial({vertexColors:true}));
  trail.frustumCulled=false;scene.add(trail);
  return (frames,f,probe,show)=>{
    contact.forEach((group,i)=>{
      const p=frames[f][i?15:12];group.position.set(p.x,0,p.z-.05);
      group.children[0].material.opacity=.98/(1+17*p.y);
    });
    trail.visible=show;
    if(!show)return;
    const count=Math.min(n,f+1),end=bones[probes[probe]][1];
    for(let j=0;j<count;j++)frames[f-j][end].toArray(path.array,j*3);
    path.needsUpdate=true;geo.setDrawRange(0,count);
  };
}
