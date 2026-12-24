import * as T from 'three';
import {panoramas} from '../cover/sky.js';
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
  let previous=-1;
  return i=>{
    if(i===previous)return;
    previous=i;
    const p=panoramas[i];
    sky(i,p);
    setAtmosphere(i);
    // 晴天雾色比首页调色略深一档，远景楼群和云海不再被浅青白雾整体洗白。
    const fog=i===0?0xa3cde6:p.fog;
    scene.background.set(fog);
    scene.fog.color.set(fog);
    // 夜间适度收低泛光环境强度，把明暗对比交给路灯光池、霓虹与月光轮廓，同时避免路牌发黑。
    ambient.color.set(0xffffff).lerp(new T.Color(p.fill),[.36,.32,.40][i]);
    ambient.groundColor.set([0xc7deed,0xf0c9c0,0x8fb0f0][i]);
    // 晴天略压低环境光：云海是大面积白色，环境光偏高时会变成没有明暗的纯白色块。
    ambient.intensity=[1.42,1.98,1.88][i];
    sun.color.set(p.sun);sun.intensity=[2.35,2.32,1.72][i];
    sun.position.set(16,[81,39,64][i],-81);
    sun.shadow.intensity=[.82,.74,.62][i];
    rim.color.set([0xfff2e3,0xffdfbe,0x9cecff][i]);rim.intensity=[.58,.86,1.18][i];
    halos.visible=i>0;halos.material.opacity=i===1?.64:1;
    fireworksGroup.visible=i===2;
    renderer.shadowMap.needsUpdate=true;
  };
}
