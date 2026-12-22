import {test} from 'node:test';
import assert from 'node:assert/strict';
import {heatFrame,hotFloors,gauge} from '../src/missions/thermal.js';
import {poseVote} from '../src/missions/parking.js';
import {trackBall,axisDistance,newBall,integrate} from '../src/missions/balance-logic.js';

test('相邻两层都升温时只取重心层，孤立高温不报异常',()=>{
  const cross=hotFloors(heatFrame(3.5,42));
  assert.equal(cross.filter(r=>r.mean>25).length,2);
  assert.equal(cross.filter(r=>r.hot).length,1);
  assert.ok(!hotFloors(heatFrame(1,22)).some(r=>r.hot));
  for(let floor=1;floor<=6;floor++)
    assert.deepEqual(hotFloors(heatFrame(floor,38)).filter(r=>r.hot).map(r=>r.floor),[floor]);
});
test('双针仪表匹配零位、满量程和最小刻度',()=>{
  assert.equal(gauge(Math.PI*.75,50,1).value,0);
  assert.equal(gauge(-Math.PI*.75,100,2).value,100);
  assert.equal(gauge(-Math.PI*.055,100,2).value,54);
  assert.equal(gauge(Math.PI,50,1).value,null);
});
test('姿态需要至少三票，初判和改判使用不同门槛',()=>{
  const votes=n=>Array.from({length:10},(_,i)=>[i<n,.8]);
  assert.equal(poseVote(votes(6)).pose,true);
  assert.equal(poseVote(votes(7),false).pose,false);
  assert.equal(poseVote(votes(8),false).pose,true);
  assert.equal(poseVote([[true,.9],[true,.9],[true,.3]]).pose,null);
  assert.equal(poseVote(votes(10).concat(votes(0))).pose,false);
});
test('球心轴线筛选、五帧窗口与 80 ms 预测限幅',()=>{
  assert.equal(axisDistance(98,260),0);assert.ok(axisDistance(200,72)>70);
  const f={samples:[],v:0,last:0};
  for(let i=0;i<10;i++)trackBall(f,i/10,i/60,.15);
  assert.equal(f.samples.length,5);assert.equal(f.predicted,f.x+.08*f.v);
  const fast=newBall(),slow=newBall();
  integrate(fast,5.1,1,.033);integrate(slow,5.1,1,.15);
  assert.ok(fast.passed&&!slow.passed&&fast.peak<slow.peak);
});
