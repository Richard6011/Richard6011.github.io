import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {patrol,signalAt,facingBack} from '../src/missions/route.js';
import {lamps,largestRegion} from '../src/missions/signal.js';
import {classifyLight} from '../src/logic.js';
import {bikes,parkingScan} from '../src/missions/parking.js';
import {projectBall,trackAt,lap,newBall,integrate,requirements} from '../src/missions/balance-logic.js';
import {startRun,pursuit,blocks,edges,drive,stops} from '../src/missions/navigation.js';
import {starAt,targets} from '../src/world/stars.js';

const approx=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-7,actual+' ≠ '+expected);
test('AIC 灯序按 10、15、3 秒循环，白色反光只亮不绿',()=>{
  assert.deepEqual([0,9.99,10,24.99,25,28].map(t=>signalAt(t)),['红灯','红灯','绿灯','绿灯','黄灯','红灯']);
  for(const [name,{scores,area}] of Object.entries(lamps)){
    assert.equal(classifyLight(scores,area).label,name==='反光'?'未知':name);
  }
  assert.equal(lamps.反光.area,0);
  assert.equal(lamps.反光.scores[2],lamps.绿灯.scores[2]);
});
test('八邻域合并对角像素，换行边界不能串联',()=>{
  assert.equal(largestRegion([1,0,0,0,1,0,0,0,1],3),3);
  assert.equal(largestRegion([0,0,1,1,0,0],3),1);
  assert.equal(largestRegion([0,0],2),0);
});
test('停车等待不受大步长影响，变为绿色后仍要等相隔 120 ms 的第二帧',()=>{
  const run=patrol(),s=run.state;
  run.jump(1);
  for(const mode of [1,3,4]){
    run.setMode(mode);run.update(8);
    assert.equal(s.phase,'hold');assert.equal(s.index,1);
    assert.notEqual(s.frame.label,'绿灯');
  }
  run.setMode(2);run.update(.11);
  assert.equal(s.frame.confirmed,false);assert.equal(s.phase,'hold');
  run.update(.06);assert.equal(s.phase,'move');assert.equal(s.frame.confirmed,true);
});
for(const branch of [0,1]){
  test('AIC 路线 '+(branch?'B':'A')+' 完成全部任务、回到起点并朝向街道',()=>{
    const run=patrol(branch),s=run.state;
    assert.equal(s.points.length,branch?22:21);
    assert.equal(s.points[6].key,branch?13:6);
    const visited=new Set();
    // B 线两次经过同一转角，任务编号会复用。按行程索引检查是否漏掉任何一次到站。
    for(let i=0;i<2000&&!s.done;i++){visited.add(s.index);run.update(.123)}
    assert.ok(s.done);
    assert.equal(visited.size,s.points.length);
    assert.deepEqual(s.points.filter(p=>p.kind!=='turn').map(p=>p.key).sort((a,b)=>a-b),
      [0,1,2,4,5,6,8,10,12,13,15,16,17,18,19,20]);
    assert.equal(s.x,s.points[0].x);assert.equal(s.z,s.points[0].z);
    approx(Math.sin(s.yaw),-1);
  });
}
test('录像使用 20 Hz 采样，第六帧确认，切换倒伏仅改变分类',()=>{
  const run=patrol(1);run.parking();
  const s=run.state,start=s.z,pose=bikes.map(b=>b.down);
  assert.ok(facingBack(s));assert.equal(s.points[s.index].key,18);
  assert.equal(parkingScan(start,start-.08,pose).total,0);
  assert.equal(parkingScan(start,start-.095,pose).total,1);
  run.update(6.3);
  const a=parkingScan(start,s.z,pose);
  assert.deepEqual([a.total,a.upright,a.fallen],[7,5,2]);
  pose[1]=false;
  const b=parkingScan(start,s.z,pose);
  assert.deepEqual([b.total,b.upright,b.fallen],[7,6,1]);
});
test('H 题图传标定保留偏置零点，远离两端时限幅',()=>{
  for(const [x,y,cm] of [[98,260,-12.5],[372,261,0],[637,257,12.5],[890,254,12.5],[0,260,-12.5]])approx(projectBall(x,y),cm);
});
test('H 题环线四个连接点连续，跑过终点后绕回直道',()=>{
  for(const [d,x,z] of [[0,-.75,-.5],[1.5,.75,-.5],[1.5+Math.PI/2,.75,.5],[3+Math.PI/2,-.75,.5],[lap+.05,-.70,-.5]]){
    const [a,b]=trackAt(d);
    approx(a,x);approx(b,z);
  }
});
test('H 题默认反馈完成五项任务，停车时过早或过晚制动均超标',()=>{
  for(let i=0;i<requirements.length;i++){
    const s=newBall(i);
    integrate(s,31,1);
    assert.ok(s.done&&s.passed,requirements[i][0]);
    assert.ok(s.history.length<=240);
  }
  for(const distance of [0,15]){
    const s=newBall(4,0,distance);integrate(s,21,1);
    assert.ok(s.done&&!s.passed);
    assert.ok(Math.abs(s.d-lap)>.02);
  }
});
test('施加扰动时保留 H 题全过程的峰值，即使恢复平衡也不能抹掉超限记录',()=>{
  const s=newBall(1);
  s.v=24;integrate(s,8,1);
  assert.ok(s.peak>1&&!s.passed);assert.ok(Math.abs(s.x)<1);
});
test('三种路况全部经过 12 个巡逻点并归位，规划中没有跨越路障或跳过路口',()=>{
  for(const block of blocks){
    const s=startRun(block);
    s.route.slice(1).forEach((n,i)=>{
      const prev=s.route[i];
      assert.ok(edges.some(edge=>edge.includes(prev)&&edge.includes(n)));
      assert.ok(!block||!block.includes(prev)||!block.includes(n));
    });
    drive(s,90,.2);
    assert.equal(s.done,true);assert.equal(s.visits,stops.length);
    assert.equal(s.x,0);assert.equal(s.z,-2);
  }
});
test('纯追踪前视距离越短，同一偏移需要更大的曲率，并且能够回正',()=>{
  const s=startRun(null);s.x=.092;
  const near=pursuit(s,.20),far=pursuit(s,.46);
  assert.ok(near.k<far.k&&far.k<0);
  drive(s,.99,.2);
  assert.ok(Math.abs(s.x)<.02);
});
test('BVH 数据与回放关节索引一致，每帧按 16 个三维毫米坐标读取',async()=>{
  const clip=JSON.parse(await readFile(new URL('../src/missions/clip.json',import.meta.url),'utf8'));
  assert.equal(clip.frames,498);assert.equal(clip.joints.length,16);
  approx(clip.seconds,1/60);
  const raw=Buffer.from(clip.points,'base64');
  assert.equal(raw.length,clip.frames*clip.joints.length*6);
  assert.notDeepEqual(raw.subarray(0,96),raw.subarray(-96));
});
test('六组跳台仅在落稳对应高度时收星',()=>{
  assert.equal(targets.length,6);
  targets.forEach(({x,z,height:y},i)=>{
    assert.equal(starAt({x,z,y,ground:true}),i);
    assert.equal(starAt({x,z,y,ground:false}),-1);
    assert.equal(starAt({x,z,y:0,ground:true}),-1);
  });
});
