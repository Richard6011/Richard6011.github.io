import * as T from 'three';
import { Shapes,random } from './shapes.js';
import { bakeStarryDome } from '../cover/starry.js';
import { isCoarsePointer } from './resolution.js';
import { skyMaterial } from './sky-material.js';

export function horizon(scene,updates,paintDome=width=>bakeStarryDome(width,width/2)){
  const coarse=isCoarsePointer(),material=skyMaterial(coarse?2048:4096);
  const dome=new T.Mesh(new T.SphereGeometry(1,32,16),material);
  // 顶点着色器忽略相机平移，因此不能按原点的小球做视锥剔除。建筑先写入深度以减少天空着色。
  dome.frustumCulled=false;dome.renderOrder=3;scene.add(dome);
  const u=material.uniforms;
  let requested=false;
  updates.push(t=>{u.time.value=t});
  return weights=>{
    u.periods.value.fromArray(weights);
    if(weights[2]>0&&!requested){
      requested=true;
      // 星点、月牙和云层独立渲染。异步油画就绪后只替换底纹，不回写时段，避免连续切换时跳回夜晚。
      Promise.resolve().then(()=>paintDome(coarse?1024:2048)).then(canvas=>{
        const texture=new T.CanvasTexture(canvas);
        texture.wrapS=T.RepeatWrapping;
        texture.generateMipmaps=false;
        texture.minFilter=T.LinearFilter;
        u.paint.value.dispose();
        u.paint.value=texture;
      }).catch(error=>console.warn('夜空油画底纹不可用',error));
    }
  };
}

function mill(scene,x,y,z,size,updates){
  const body=new Shapes(scene);
  body.cone(0xfcf0d5,0,4.8,0,.62,10);
  body.orb(0xf5e7d2,0,9.5,0,.59,.58,.88);
  const pivot=body.finish();pivot.position.set(x,y,z);pivot.scale.setScalar(size);
  const blades=new Shapes(pivot);
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3;
    blades.beam(0xfffeeb,[0,0,0],[Math.sin(a)*4.45,Math.cos(a)*4.45,0],.11);
    blades.box(0xfaf9ed,Math.sin(a)*1.85,Math.cos(a)*1.85,0,.38,3.5,.115,[0,0,-a]);
    blades.box(0xff7b39,Math.sin(a)*4.23,Math.cos(a)*4.23,0,.23,.59,.2,[0,0,-a]);
  }
  blades.orb(0xff8a4f,0,0,.16,.45,.45,.42);
  const hub=blades.finish();hub.position.set(0,9.5,.72);
  updates.push(t=>hub.rotation.z=.43*t+x);
}

export function highlands(scene,updates) {
  const s=new Shapes(scene),r=random(36);
  for(let i=0;i<72;i++){
    const a=i*.087,dist=112+r()*54;
    const x=Math.cos(a)*dist,z=Math.sin(a)*dist;
    s.rock(0x79a1be,x,-13,z,14+r()*14,16+r()*20,13,[.05,0,.17*r()]);
    // 立体云堤只环绕在站点与高架铁轨外侧（r>=64），中央与桥下留给清澈流动的云海星湖，避免云球戳破湖面。
    for(const rad of [66,94]){
      const d=rad+r()*14;
      const c=i%4?0xfff9f1:0xffe9db;
      s.orb(c,d*Math.cos(a),-8.8-r()*2.5,d*Math.sin(a),8+r()*10,3.6+r()*3.2,8+r()*7);
      s.orb(0xfff9f0,(d+5)*Math.cos(a),-8.4+r()*1.2,(d+4)*Math.sin(a),5.5+r()*5,2.8+r()*2.8,6.5);
    }
  }
  // 高低错落的小岛衬托站台高度，保留正面铁轨和太阳所在的空隙。
  for(const [x,z,y,k] of [[-46,-80,11,2.1],[48,-81,9,1.32],[-92,8,6,1.5],[85,24,7,1.58],[2,97,9,2.3],[-72,62,10,1.2]]){
    s.rock(0xb4a387,x,y-6*k,z,8*k,7*k,7*k);
    s.cone(0x917b75,x,y-10*k,z,5.4*k,18*k,[0,0,Math.PI]);
    s.tube(0x67825c,x,y,z,6.84*k,1.5*k);
    for(let j=0;j<16;j++){
      const a=j*.3927,px=x+5.7*k*Math.cos(a),pz=z+5.7*k*Math.sin(a);
      s.rock(j%3?0x58794a:0xd6a74b,px,y+.7*k,pz,1.42*k,(.9+r())*k,1.25*k);
    }
    if(x===-46 || x===2){
      s.tube(0xf5d5a5,x,y+2.5*k,z,2.9*k,4*k);
      s.tube(0x1e4a60,x,y+3.4*k,z,2.94*k,1.1*k);
      s.orb(0xd4ebec,x,y+4.4*k,z,2.8*k,2.9*k,2.8*k);
      s.tube(0xffac49,x,y+4.7*k,z,2.99*k,.26*k);
      s.tube(0x234054,x+3.6*k,y+4*k,z,.1,7*k);
      // 天文台观测缝与塔顶航标微光，远景更有细节辨识度
      s.box(0xffea9a,x,y+2.6*k,z+2.92*k,.9*k,1.2*k,.12*k,null,true);
      s.orb(0xff6b52,x+3.6*k,y+7.6*k,z,.24*k,.24*k,.24*k,true);
    }else{
      mill(scene,x,y,z,k,updates);
      // 风车岛补缀一间守塔小屋和几株小冷杉，打破空荡圆盘感
      s.box(0xe6be8a,x-2.4*k,y+1.45*k,z+1.8*k,2.2*k,1.6*k,1.8*k);
      s.cone(0x225a6b,x-2.4*k,y+2.75*k,z+1.8*k,1.7*k,1.4*k);
      s.box(0xffdf88,x-2.4*k,y+1.4*k,z+2.72*k,.65*k,.65*k,.08*k,null,true);
      for(let p=0;p<3;p++){
        const pa=p*2.1+.6,tx=x+Math.cos(pa)*3.8*k,tz=z+Math.sin(pa)*3.8*k;
        s.tube(0x6d4235,tx,y+1.2*k,tz,.18*k,1.2*k);
        s.cone(p%2?0x266d58:0x3f8863,tx,y+2.6*k,tz,1.05*k,2.6*k);
      }
    }
  }
  s.finish();
  // 北侧两只气球移到外沿，留出轨道仪和摩天轮的轮廓，避免气球在初始视角中穿过轮毂。
  const balloonSpecs=[
    [-24,16,-27,0xe25c35,0xffdea0],
    [38,23,-44,0x5168b2,0xffe8a8],
    [-37,16,33,0xe59b32,0xfff2cc],
    [15,18,52,0x3d66a8,0xffc974],
  ];
  for(const [idx,[x,y,z,mainCol,bandCol]] of balloonSpecs.entries()){
    const b=new Shapes(scene);
    b.orb(mainCol,0,0,0,2.35,2.82,2.35);
    b.tube(bandCol,0,.15,0,2.39,.72);
    b.tube(0x1f3d52,0,-.72,0,2.18,.24);
    b.orb(0xffcf64,0,-2.72,0,.28,.34,.28,true);
    b.box(0x975a30,0,-3.9,0,1.1,.8,1.1);
    b.box(0xd99b52,0,-3.48,0,1.18,.12,1.18);
    for(const k of [-1,1])for(const m of [-1,1])b.beam(0x573a2a,[k*.9,-2.1,m*.45],[.45*k,-3.6,m*.45],.038);
    const balloon=b.finish();
    updates.push(t=>balloon.position.set(x+Math.sin(t*.11+idx*1.6)*2.1,y+.75*Math.cos(t*.28+idx),z));
  }
}

