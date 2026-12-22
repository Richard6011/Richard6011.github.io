import {test} from 'node:test';
import assert from 'node:assert/strict';
import {nodes,lane,edges,stops,segment,obstacles,culverts,tunnels,edgeKey} from '../src/missions/course.js';
import {startRun,pursuit,drive,seekEvent} from '../src/missions/navigation.js';
import {acceptFront,observe,recognize,accumulate,cardMask} from '../src/missions/inspection.js';

test('赛题尺寸、四段中央隧道和两种可摆放路段',()=>{
  assert.equal(lane,.2);
  for(const [axis,extent] of [[0,3.2],[1,4.4]]){
    const coords=Object.values(nodes).map(p=>p[axis]);
    assert.equal(Math.max(...coords)-Math.min(...coords)+lane,extent);
  }
  assert.equal(edges.length,29);
  assert.equal(stops.length,12);
  for(const [a,b] of edges.slice(3))assert.ok(Math.abs(segment(a,b).length-1)<1e-6);
  assert.equal(tunnels.size,4);
  for(let i=2;i<=5;i++)assert.ok(tunnels.has(edgeKey(i+'_3',i+'_2')));
  assert.equal(culverts.length,8);assert.equal(obstacles.length,3);
  const ids=new Set(tunnels);
  for(const o of [...culverts,...obstacles]){
    assert.ok(edges.some(e=>edgeKey(...e)===o.id));
    assert.ok(!ids.has(o.id));ids.add(o.id);
    if(o.kind!=='涵洞')assert.doesNotMatch(o.id,/1_/);
  }
});

test('全部路况按检测结果封边，通过十二点，补扫涵洞与隧道，最终归位',()=>{
  for(const barriers of [[],...obstacles.map(o=>[o]),obstacles]){
    const s=startRun(barriers);
    assert.equal(s.closed.size,0);
    assert.deepEqual(s.route,startRun([]).route);
    drive(s,250,.2);
    assert.ok(s.done);
    assert.equal(s.visits,stops.length);
    assert.deepEqual(s.visited,new Set(stops));
    assert.deepEqual([s.x,s.z],nodes['0_0']);
    assert.deepEqual(s.closed,new Set(barriers.map(o=>o.id)));
    assert.deepEqual(s.crossed,tunnels);
    assert.equal(s.records.size,8);
    for(const gate of culverts){
      const results=s.records.get(gate.id).results;
      assert.deepEqual(new Set(results),new Set(gate.cards.map(c=>c.type+c.id+'号')));
    }
    for(let i=1;i<s.route.length;i++){
      const id=edgeKey(s.route[i-1],s.route[i]);
      assert.ok(edges.some(edge=>edgeKey(...edge)===id));
      assert.ok(!s.closed.has(id));
    }
  }
});
test('绕行时提前发现的巡逻标签立即生效，回程不重复累计',()=>{
  const s=startRun();
  while(!s.done&&s.visits<2)drive(s,.1,.2);
  assert.deepEqual([...s.visited],['1_2','3_1']);
  drive(s,6,.2);
  assert.equal(s.visits,3);
});
test('先制动后倒车，撤回原路口才切换路径，保留历史检查',()=>{
  const s=startRun();
  seekEvent(s,'block',.2);
  const old=s.route,gate=s.records.size,blocked=s.target.id;
  assert.equal(s.phase,'stop');assert.equal(s.hits,3);assert.equal(s.speed,0);
  drive(s,.65,.2);
  assert.equal(s.phase,'reverse');assert.ok(s.speed<0);
  assert.equal(old,s.route);
  drive(s,1,.2);
  assert.notEqual(s.route,old);assert.ok(s.closed.has(blocked));
  assert.equal(gate,s.records.size);
});
test('前视过滤下一路段、过远的涵洞、偏航与无效分数',()=>{
  const frame={kind:'施工牌',score:.45,distance:.5,lateral:.11,angle:0,bottom:.35,remaining:.65};
  assert.ok(acceptFront(frame));
  for(const extra of [{distance:.61},{lateral:.19},{score:.44},{bottom:.34},{kind:'涵洞'}])
    assert.ok(!acceptFront({...frame,...extra}));
  const gate={...frame,lateral:0,kind:'涵洞'};
  assert.ok(acceptFront(gate));assert.ok(!acceptFront({...gate,angle:.11}));
});
test('同一采集帧不累计，不同身份或弱证据打断连续三帧',()=>{
  const [a,b]=culverts[0].cards.map(card=>recognize(observe(cardMask(card),4,0)));
  let v=accumulate(null,a,1);
  assert.equal(accumulate(v,a,1).hits,1);
  v=accumulate(v,b,2);assert.equal(v.hits,1);
  v=accumulate(v,{...b,score:.48},3);assert.equal(v.hits,0);
  for(const i of [4,5,6])v=accumulate(v,b,i);
  assert.ok(v.confirmed);
});
test('侧视完全遮挡会超时，翻转只发生一次，下一侧可正常确认',()=>{
  const s=startRun();s.occlusion=1;seekEvent(s,'scan',.2);
  const {x,z,target}=s;
  drive(s,11.8,.2);
  assert.equal(s.phase,'scan');assert.equal(s.side,0);
  assert.deepEqual([x,z],[s.x,s.z]);
  drive(s,.6,.2);
  assert.equal(s.phase,'flip');assert.equal(s.side,1);
  s.occlusion=0;drive(s,3.6,.2);
  assert.deepEqual(s.records.get(target.id).results,['未确认','刀具7号']);
  assert.equal(s.phase,'drive');
});
test('直线横偏时短前视产生更大曲率，随后回正',()=>{
  const s=startRun([]);
  // 起步到丁字口只有 20 cm，在第一个 1 m 直道比较两种前视距离。
  s.i=2;s.x=-.47;s.z=-1.9;s.yaw=0;
  assert.ok(pursuit(s,.2).k<pursuit(s,.46).k&&pursuit(s,.46).k<0);
  drive(s,2,.2);
  assert.ok(Math.abs(s.x+.5)<.01);
});
