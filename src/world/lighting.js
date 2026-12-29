import * as T from 'three';
import {createPeriodBlend} from './period-blend.js';
import {random} from './shapes.js';
import {createAtmosphere} from './atmosphere.js';

// 每组火花共享顶点缓冲。初速度沿球面分布，阻力逐渐减速，重力让尾迹下垂。
function fireworks(scene,updates,texture){
  const bursts=new T.Group(),rand=random(147);
  scene.add(bursts);
  const count=84,tails=4;
  const velocity=Array.from({length:count},(_,i)=>{
    const a=i*2.4,h=2*rand()-1,r=Math.sqrt(1-h*h),speed=10+rand()*6;
    return new T.Vector3(Math.cos(a)*r,h,Math.sin(a)*r).multiplyScalar(speed);
  });
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4-.32;
    const geometry=new T.BufferGeometry();
    const pos=new T.BufferAttribute(new Float32Array(count*tails*3),3);
    const colors=new T.BufferAttribute(new Float32Array(count*tails*3),3);
    const color=new T.Color([0xffbc5c,0x73fff3,0xff8bbb,0xa3beff][i%4]);
    for(let j=0;j<colors.count;j++){
      const k=1.9/(1+j%tails);
      colors.setXYZ(j,color.r*k,color.g*k,color.b*k);
    }
    geometry.setAttribute('position',pos);geometry.setAttribute('color',colors);
    const mat=new T.PointsMaterial({map:texture,size:1.18,blending:T.AdditiveBlending,
      transparent:true,vertexColors:true,depthWrite:false,fog:false});
    const points=new T.Points(geometry,mat);
    points.position.set(Math.sin(a)*77,30+i%3*4,-Math.cos(a)*77);
    points.frustumCulled=false;bursts.add(points);
    updates.push(t=>{
      if(!bursts.visible)return;
      const age=(t+i*1.94+.6)%4.8;
      points.visible=!reduce.matches&&age<2.3;
      if(!points.visible)return;
      mat.opacity=Math.min(1,age*5,(2.3-age)*.9);
      for(let j=0;j<tails;j++){
        const u=Math.max(0,age-j*.033),r=1-Math.exp(-u);
        velocity.forEach((v,n)=>pos.setXYZ(n*tails+j,v.x*r,v.y*r-3.3*u*u,v.z*r));
      }
      pos.needsUpdate=true;
    });
  }
  return bursts;
}

export function plazaLighting(scene,updates,texture,lamps,sky,ambient,sun,rim,renderer){
  // 路灯共用一个点精灵材质，移动端也无需为每根灯杆单独计算点光源。
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(lamps,3));
  const halos=new T.Points(geometry,new T.PointsMaterial({map:texture,color:0xffcd75,
    size:5,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
  scene.add(halos);
  const fireworksGroup=fireworks(scene,updates,texture);
  const setAtmosphere=createAtmosphere(scene,updates,texture,lamps,renderer);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  // 阴影图只烘焙一次，取正午和傍晚之间的入射角，避免过渡期间每帧重绘整座广场的阴影。
  sun.position.set(9,52,-81);
  const blend=createPeriodBlend((weights,mix,tint)=>{
    sky(weights);
    setAtmosphere(weights,mix,tint);
    tint(scene.fog.color,0xa7ccf5,0xef947a,0x111c38);
    scene.background.copy(scene.fog.color);
    tint(ambient.color,0xe0edff,0xffcdca,0xa6bcff);
    tint(ambient.groundColor,0xc7deed,0xd79fa4,0x4c568c);
    ambient.intensity=mix(1.48,1.32,1.12);
    tint(sun.color,0xfff1d9,0xffb064,0xacbcff);
    sun.intensity=mix(2.46,2.2,1.09);
    sun.shadow.intensity=mix(.82,.74,.56);
    tint(rim.color,0xfff2e3,0xffcfaa,0xffd59c);
    rim.intensity=mix(.58,.72,.84);
    halos.material.opacity=mix(0,.52,.92);
    halos.visible=halos.material.opacity>0;
    fireworksGroup.visible=weights[2]>.7;
  });
  updates.push((t,dt)=>blend.advance(dt));
  return i=>blend.select(i,reduce.matches);
}
