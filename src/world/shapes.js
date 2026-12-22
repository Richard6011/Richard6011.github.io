import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// 重复的砖、窗、轮子按几何体和材质合成实例，一百盏灯也仅提交同一批绘制命令。
// 移动的列车和机器人各有自己的局部坐标系，不必每帧更新所有零件矩阵。
export class Shapes {
  constructor(parent){
    this.node=new T.Group();parent.add(this.node);
    this.parts=new Map();
  }
  add(kind, color, pos, size, rotation, lit=false) {
    const m=new T.Matrix4();
    const q=rotation?.isQuaternion ? rotation : new T.Quaternion().setFromEuler(new T.Euler(...(rotation||[0,0,0])));
    m.compose(new T.Vector3(...pos),q,new T.Vector3(...size));
    const key=kind+(lit?'*':'');
    if(!this.parts.has(key))this.parts.set(key,[]);
    this.parts.get(key).push([m,new T.Color(color)]);
  }
  box(c,x,y,z,w,h,d,rot,lit){this.add('box',c,[x,y,z],[w,h,d],rot,lit)}
  soft(c,x,y,z,w,h,d,rot,lit){this.add('soft',c,[x,y,z],[w,h,d],rot,lit)}
  orb(c,x,y,z,w,h,d,lit,rot){this.add(w<.23?'bead':w>=5?'puff':'orb',c,[x,y,z],[w,h,d],rot,lit)}
  rock(c,x,y,z,w,h,d,rot,lit){this.add('rock',c,[x,y,z],[w,h,d],rot,lit)}
  tube(c,x,y,z,r,h,rot,lit){
    // 赛台以米建模，几厘米的轮毂和镜头在部件视角中会占满屏幕，单独提高圆周精度。
    const kind=r>=.35?'tube':this.node.userData.precise&&r>=.004?'detail':'rod';
    this.add(kind,c,[x,y,z],[r,h,r],rot,lit);
  }
  cone(c,x,y,z,r,h,rot,lit){this.add('cone',c,[x,y,z],[r,h,r],rot,lit)}
  ring(c,x,y,z,r,rot=[Math.PI/2,0,0],lit=true){this.add('ring',c,[x,y,z],[r,r,r],rot,lit)}
  beam(c,a,b,r,lit=false){
    const v=new T.Vector3(...b).sub(new T.Vector3(...a));
    const length=v.length();
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());
    this.tube(c,...a.map((n,i)=>(n+b[i])/2),r,length,q,lit);
  }
  finish(castShadow=false){
    const make={
      box:()=>new T.BoxGeometry(),soft:()=>new RoundedBoxGeometry(1,1,1,2,.18),
      // 小灯、水珠、云团和细杆在整片广场重复数百次，按屏幕占比减少几何分段。
      bead:()=>new T.SphereGeometry(1,7,5),puff:()=>new T.SphereGeometry(1,11,7),
      rod:()=>new T.CylinderGeometry(1,1,1,7),detail:()=>new T.CylinderGeometry(1,1,1,32),
      orb:()=>new T.SphereGeometry(1,14,10),rock:()=>new T.DodecahedronGeometry(1),
      tube:()=>new T.CylinderGeometry(1,1,1,20),cone:()=>new T.ConeGeometry(1,1,10),
      ring:()=>new T.TorusGeometry(1,.015,6,64)
    };
    for(const [key,items] of this.parts){
      const geometry=make[key.replace('*','')]();
      const material=key.endsWith('*')?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.69,metalness:.12});
      const mesh=new T.InstancedMesh(geometry,material,items.length);
      items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
      // 仅把不透明、静止的实体写入一次性阴影图，灯泡和自发光线保持明亮。
      mesh.castShadow=castShadow&&!key.endsWith('*');
      this.node.add(mesh);
    }
    this.parts.clear();
    return this.node;
  }
}

// 固定随机种子使重新进入时远山、灯窗、花草的位置可重现。
export function random(seed) {
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
}
export function glowTexture(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);
  for(const [t,a] of [[0,1],[.12,.74],[.38,.26],[1,0]])gradient.addColorStop(t,`rgba(255,255,255,${a})`);
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
  return new T.CanvasTexture(canvas);
}
export function glow(parent,texture,color,x,y,z,scale,alpha=.55){
  const sprite=new T.Sprite(new T.SpriteMaterial({map:texture,color,opacity:alpha,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
  sprite.position.set(x,y,z);sprite.scale.set(scale,scale,1);parent.add(sprite);
}
