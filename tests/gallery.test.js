import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gallery,stations,stops} from '../src/data.js';
import {albums,locatePhoto} from '../src/gallery/catalog.js';
import {viewedPrint,prints,hall} from '../src/world/gallery-layout.js';
import {spawn,floorAt,advance,motion} from '../src/world/physics.js';
import {sampleJet,impactAge} from '../src/world/fountain.js';

test('展墙和底片有对应的本地 WebP，分组和画框索引不串片',()=>{
  const ids=new Set();
  const verify=file=>{
    const data=readFileSync(new URL('../'+file,import.meta.url));
    assert.equal(data.toString('ascii',8,12),'WEBP');
  };
  for(const [a,{photos}] of albums.entries()){
    for(const [n,[id]] of photos.entries()){
      assert.deepEqual(locatePhoto(id),{album:a,index:n});
      assert.ok(!ids.has(id));ids.add(id);
      verify('public/assets/gallery/'+id+'.webp');
    }
  }
  assert.equal(ids.size,18);
  for(const {id} of prints){
    assert.ok(ids.has(id));verify('src/world/prints/'+id+'.webp');
  }
});

test('从东侧环廊走入摄影馆，不能穿透门柱、花箱和后墙',()=>{
  assert.equal(stations[7],gallery);assert.ok(stops.includes(gallery));
  const p=spawn(gallery);
  assert.equal(floorAt(p.x,p.z),0);
  assert.equal(floorAt(28,0),Infinity); // 保持原本六座桥，不能从广场踏空走到展馆
  for(let x=38;x<=51;x+=.05)assert.equal(floorAt(x,0),0);
  assert.equal(floorAt(gallery.x-hall.front,3),Infinity);
  assert.equal(floorAt(gallery.x-3,-4),Infinity);
  advance(p,3,1,0,motion.run,false);
  assert.ok(p.x>51&&p.x<gallery.x-hall.back);
  advance(p,3,0,1,motion.run,false);
  assert.ok(p.z>5&&p.z<hall.half);
});

test('正对展画可逐张选中，透过实墙或仰视屋顶不会误选',()=>{
  for(const frame of prints){
    const {x,z,yaw,y}=frame;
    const dx=-Math.cos(yaw),dz=Math.sin(yaw);
    const eye={x:gallery.x-z+dx*2,y,z:x+dz*2};
    assert.equal(viewedPrint(eye,{x:-dx,y:0,z:-dz})?.id,frame.id);
    assert.equal(viewedPrint(eye,{x:0,y:1,z:0}),undefined);
  }
  // 从门外右侧望向后墙时，首先选中的应是门口的合影。
  assert.equal(viewedPrint({x:42,y:2,z:5},{x:1,y:0,z:0}).id,'robocup');
});

test('喷泉连续变压，飞行中的水沿抛物线运动，落点始终位于池内',()=>{
  const point={};
  for(let i=0;i<16;i++){
    let highest=-Infinity,lowest=Infinity;
    for(let t=0;t<6;t+=.11){
      const flight=impactAge(i,t);
      const hit=sampleJet(i,t,flight,point);
      assert.ok(Math.abs(hit.radius-2.78)<.002&&Math.abs(hit.y-.525)<.004);
      const peak=sampleJet(i,t,flight*.45,point).y;
      highest=Math.max(peak,highest);lowest=Math.min(peak,lowest);
      for(let n=0;n<20;n++){
        const q=sampleJet(i,t,flight*n/20,point);
        assert.ok(q.radius>=1.38&&q.radius<=2.78&&q.y>=.525);
      }
    }
    assert.ok(highest-lowest>.85);
    // 等时间间隔跟踪同一批水，水平匀速，垂向二阶差分等于重力。
    const [a,b,c]=[0,.1,.2].map(age=>sampleJet(i,1+age,age,{}));
    assert.ok(Math.abs(a.radius-2*b.radius+c.radius)<1e-7);
    assert.ok(Math.abs(a.y-2*b.y+c.y+.0981)<1e-7);
  }
});
