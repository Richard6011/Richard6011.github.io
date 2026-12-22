import * as T from 'three';
import {Shapes} from '../../world/shapes.js';
import {trunk,limb,shoe,lengths} from './suit.js';
import {probes,bones} from './record.js';

const up=new T.Vector3(0,1,0);
const placements=[[.074,.126],[-.055,.058],[-.077,.043],[-.055,.058],[-.077,.043],
  [-.145,.084],[-.126,.053],[-.145,.084],[-.126,.053]];

// 板座相对绑带定位。把芯片、引脚、电源灯和接插件放在同一个局部坐标系内，近景能逐个辨认。
function sensor(parent,i){
  const s=new Shapes(parent);
  const [height,r]=placements[i];
  s.node.position.set(0,height,-r);
  s.soft(0x091523,0,0,-.004,.073,.055,.019);
  s.box(0x057268,0,0,-.015,.063,.044,.004);
  s.box(0x101821,0,0,-.019,.021,.021,.005);
  for(const k of [-1,1]){
    for(let n=-3;n<=3;n++){
      s.box(0xead079,k*.024,n*.005,-.018,.004,.003,.003);
      s.box(0xb6cace,k*.012,n*.003,-.018,.004,.001,.002);
    }
    for(const t of [-1,1])s.tube(0xb2c8dd,k*.032,t*.022,-.013,.0027,.004,[Math.PI/2,0,0]);
  }
  s.box(0xeeeadd,0,i&&i%2===0?.021:-.021,-.017,.018,.009,.01);
  const led=new T.Mesh(new T.BoxGeometry(.021,.004,.003),new T.MeshBasicMaterial());
  led.position.set(0,.015,-.018);s.node.add(led);
  return {node:s.finish(),led};
}

// 导线两端跟随各自的绑带，中间略向外侧垂落。用固定数量的圆柱实例避免播放时逐帧创建几何体。
function wires(parent){
  const count=16;
  const mesh=new T.InstancedMesh(new T.CylinderGeometry(.003,.003,1,6),new T.MeshStandardMaterial({color:0x091521}),count*4);
  mesh.frustumCulled=false;parent.add(mesh);
  const from=new T.Vector3(),to=new T.Vector3(),v=new T.Vector3(),piece=new T.Object3D();
  return points=>{
    for(let j=0;j<4;j++){
      const a=points[1+2*j],b=points[2+2*j],side=j%2?1:-1;
      from.copy(a);
      for(let n=1;n<=count;n++){
        const t=n/count,arc=4*t*(1-t);
        to.lerpVectors(a,b,t);
        to.x+=side*arc*.113;to.y-=arc*.096;to.z-=arc*.052;
        piece.position.lerpVectors(from,to,.5);
        piece.scale.y=v.subVectors(to,from).length()+.001;
        piece.quaternion.setFromUnitVectors(up,v.normalize());piece.updateMatrix();
        mesh.setMatrixAt(j*count+n-1,piece.matrix);
        from.copy(to);
      }
    }
    mesh.instanceMatrix.needsUpdate=true;
  };
}

export function mannequin(parent){
  const root=new T.Group();parent.add(root);
  const body=probes.map((_,i)=>i?limb(root,i):trunk(root));
  const sensors=body.map(sensor),anchors=body.map(()=>new T.Vector3());
  const plugs=body.map(()=>new T.Vector3());
  const feet=[shoe(root),shoe(root)],connect=wires(root);
  body.forEach((m,i)=>m.userData.index=i);
  const x=new T.Vector3(),y=new T.Vector3(),z=new T.Vector3(),basis=new T.Matrix4(),bone=new T.Vector3();
  function pose(points,chosen=-1){
    // 由左右肩连线和脊柱重建正交坐标。只有骨点位置，绕骨轴的扭转采用肩线到肢体的最短旋转近似。
    y.subVectors(points[3],points[0]).normalize();
    x.subVectors(points[7],points[4]);
    z.crossVectors(x,y).normalize();x.crossVectors(y,z);
    const torso=body[0];
    torso.position.lerpVectors(points[0],points[3],.5);
    torso.quaternion.setFromRotationMatrix(basis.makeBasis(x,y,z));
    for(let i=0;i<body.length;i++){
      const m=body[i];
      if(i){
        const [a,b]=bones[probes[i]];
        m.position.lerpVectors(points[a],points[b],.5);
        m.scale.y=bone.subVectors(points[a],points[b]).length()/lengths[i];
        m.quaternion.setFromUnitVectors(y,bone.normalize()).multiply(torso.quaternion);
      }
      const {node,led}=sensors[i];led.material.color.setHex(chosen===i?0xffb01a:0x38fff1);
      // 轨迹和相机共用局部坐标；漫游展台会再次整体旋转和缩放模型。
      m.updateMatrix();
      anchors[i].copy(node.position);anchors[i].z-=.022;anchors[i].applyMatrix4(m.matrix);
      plugs[i].copy(node.position);plugs[i].z-=.018;
      plugs[i].y+=i%2?-.021:.021;plugs[i].applyMatrix4(m.matrix);
    }
    connect(plugs);
    feet.forEach((foot,i)=>{
      foot.position.copy(points[i?15:12]);
      foot.rotation.y=Math.atan2(z.x,z.z)+(i?-.12:.12);
    });
  }
  return {root,body,anchors,pose};
}

// 骨架层只显示实录的 16 个关节点，省去推测的头、手指和穿戴件。
export function skeleton(parent){
  const root=new T.Group();parent.add(root);
  const sphere=new T.SphereGeometry(1,16,12),cylinder=new T.CylinderGeometry(1,1,1,12);
  const joints=Array.from({length:bones.length+1},()=>{
    const m=new T.Mesh(sphere,new T.MeshStandardMaterial({color:0x62fff2}));
    m.scale.setScalar(.029);root.add(m);return m;
  });
  const segments=bones.map((_,i)=>{
    const m=new T.Mesh(cylinder,new T.MeshStandardMaterial());
    m.userData.index=probes.indexOf(i);root.add(m);return m;
  });
  const direction=new T.Vector3(),anchors=probes.map(()=>new T.Vector3());
  function pose(points,chosen){
    joints.forEach((m,i)=>m.position.copy(points[i]));
    bones.forEach(([a,b],i)=>{
      const m=segments[i],active=i===probes[chosen];
      m.position.lerpVectors(points[a],points[b],.5);
      const r=active?.023:.015;
      m.scale.set(r,direction.subVectors(points[b],points[a]).length(),r);
      m.quaternion.setFromUnitVectors(up,direction.normalize());
      m.material.color.setHex(active?0xffa42a:0xc4e2f9);
      if(m.userData.index>=0)anchors[m.userData.index].copy(m.position);
    });
  }
  return {root,body:segments,anchors,pose};
}
