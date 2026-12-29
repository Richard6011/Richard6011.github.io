import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from 'three';
import {coverCamera,shots} from '../src/cover/camera.js';
import {resizeBuffer} from '../src/world/resolution.js';
import {sceneWarmup} from '../src/world/warmup.js';

test('同尺寸切换镜头不重建缓冲区，调节倍率只重建一次',()=>{
  let count=0,dpr=1;
  const domElement={width:0,height:0};
  const renderer={
    domElement,getPixelRatio:()=>dpr,
    setDrawingBufferSize(w,h,ratio){
      count++;dpr=ratio;
      domElement.width=Math.floor(w*dpr);domElement.height=Math.floor(h*dpr);
    }
  };
  for(const scale of [1,1,.85,.85])resizeBuffer(renderer,991,557,scale);
  assert.equal(count,2);
  assert.equal(domElement.width,842);
});

test('预编译期间切换场景，仅恢复最新的可见画面',async()=>{
  let finish,count=0;
  const calls=[];
  const start=sceneWarmup({compileAsync(){
    count++;return new Promise(resolve=>finish=resolve);
  }});
  start(()=>calls.push(1));
  start(null);
  start(()=>calls.push(2));
  finish();
  await new Promise(resolve=>setImmediate(resolve));
  start(()=>calls.push(3));
  assert.equal(count,1);
  assert.deepEqual(calls,[2,3]);
});

test('跟车镜头在不同帧率下保持一致，所有机位始终瞄准车头',()=>{
  const anchor=new Vector3(0,1.97,4.65);
  for(const ratio of [390/844,16/9]){
    function sample(hz){
      const camera=new PerspectiveCamera(43,ratio,.1,108),rig=coverCamera(camera);
      for(let i=0;i<shots.length;i++){
        assert.equal(rig.next(),shots[(i+1)%shots.length].name);
        for(let j=0;j<hz/2;j++)rig.update(1/hz,1,.4,-.3,false);
        const direction=camera.getWorldDirection(new Vector3());
        assert.ok(direction.dot(anchor.clone().sub(camera.position).normalize())>.99999);
      }
      return camera.position;
    }
    assert.ok(sample(60).distanceTo(sample(144))<1e-8);
  }
});

test('减少动态效果时直接切换机位且不随指针晃动',()=>{
  const camera=new PerspectiveCamera(),rig=coverCamera(camera);
  rig.next();rig.update(.01,1,0,0,true);
  const fixed=camera.position.clone();
  rig.update(.02,8,.5,-.5,true);
  assert.ok(camera.position.distanceTo(fixed)<1e-8);
});
