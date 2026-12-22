import test from 'node:test';
import assert from 'node:assert/strict';
import {calibrated,scales,reading,direction,detectHand,rad} from '../src/missions/dials/scale.js';

test('规则与现场刻度可逆，跨过零度后仍能读取负温度和量程端点',()=>{
  for(const field of [false,true])for(const base of scales){
    const scale=calibrated(base,field);
    const max=scale.min+10*(scale.marks.length-1);
    for(let n=scale.min;n<=max;n+=scale.step){
      const a=direction(scale,n);
      assert.equal(reading(scale,a-360),n);
      assert.equal(reading(scale,a+360),n);
    }
    assert.equal(reading(scale,scale.marks[0]-5),null);
    assert.equal(reading(scale,scale.marks.at(-1)+5),null);
  }
  assert.equal(reading(scales[0],179.1),-20);
  assert.equal(reading(scales[0],27.9),50);
  assert.equal(reading(scales[1],-120),100);
});

test('暗线搜索忽略短尾和黑色轴帽，无指针时拒绝报数',()=>{
  const pixels=new Uint8ClampedArray(600*600*4).fill(240);
  for(const [i,value] of [[0,-13],[1,72]]){
    const scale=scales[i],a=direction(scale,value)*rad;
    const [cx,cy]=scale.center;
    assert.equal(detectHand(pixels,scale),null);
    // 合成粗细不同的针身与反向配重，不把预期值传给检测算法。
    for(let y=0;y<600;y++)for(let x=0;x<600;x++){
      const u=x-cx,v=y-cy,d=u*Math.cos(a)+v*Math.sin(a);
      const w=Math.abs(u*Math.sin(a)-v*Math.cos(a));
      if(u*u+v*v<13**2||d>=0&&d<scale.radius*.9&&w<2||d<0&&d>-.23*scale.radius&&w<6){
        const offset=(y*600+x)*4;pixels.fill(18,offset,offset+3);
      }
    }
    assert.equal(detectHand(pixels,scale)?.value,value);
  }
});
