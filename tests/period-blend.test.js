import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Color} from 'three';
import {createPeriodBlend} from '../src/world/period-blend.js';

test('首次进场与减少动态效果直接使用目标色，稳定后不再更新',()=>{
  const frames=[];
  const sky=createPeriodBlend((weights,mix,tint)=>{
    const color=new Color();
    tint(color,0xff0000,0x0000ff,0xffffff);
    frames.push([mix(1,2,3),color.getHex()]);
  });
  sky.select(2);sky.advance(.1);sky.select(2);
  sky.select(1,true);sky.advance(.5);
  assert.deepEqual(frames,[[3,0xffffff],[2,0x0000ff]]);
});

test('快速换时段从上一帧继续，三项权重归一且最终收敛',()=>{
  let frame;
  const sky=createPeriodBlend(weights=>{
    assert.ok(weights.every(w=>w>=0&&w<=1));
    assert.ok(Math.abs(weights.reduce((a,b)=>a+b)-1)<1e-8);
    frame=[...weights];
  });
  sky.select(2);sky.select(0);sky.advance(.575);
  assert.deepEqual(frame,[.5,0,.5]);
  sky.select(1);sky.advance(0);
  assert.deepEqual(frame,[.5,0,.5]);
  sky.advance(.2);
  assert.ok(frame.every(w=>w>0));
  sky.advance(1);
  assert.deepEqual(frame,[0,1,0]);
});
