import test from 'node:test';
import assert from 'node:assert/strict';
import {bones,measure,probes,names,interval} from '../src/missions/motion/record.js';
import {takes,heading,exhibitPose,viewYaw} from '../src/missions/motion/takes.js';
const {frames,smooth}=takes[1];

test('九路动捕使用同一时钟，肘膝屈曲角不受所选近端或远端影响',()=>{
  assert.equal(probes.length,9);assert.equal(names.length,9);
  const profiles=probes.map((_,i)=>measure(i,frames));
  assert.equal(profiles[0][0].flex,null);
  for(const series of profiles){
    assert.equal(series.length,498);
    assert.equal(series[0].rate,0);assert.equal(series[0].speed,0);
    for(const item of series){
      assert.ok(item.tilt>=0&&item.tilt<=180);
      assert.ok(Number.isFinite(item.rate)&&Number.isFinite(item.speed));
    }
  }
  for(const i of [1,3,5,7]){
    assert.deepEqual(profiles[i].map(p=>p.flex),profiles[i+1].map(p=>p.flex));
  }
});

test('右前臂倾角与屈肘角采用不同基准，末端速度取手部相邻两帧位移',()=>{
  const series=measure(4,frames);
  assert.equal(series[0].tilt.toFixed(1),'101.1');
  assert.equal(series[0].flex.toFixed(1),'59.7');
  const i=frames.findIndex((p,j)=>j>0&&p[9].distanceTo(frames[j-1][9])>.005);
  assert.ok(i>0);
  assert.equal(series[i].speed,frames[i][9].distanceTo(frames[i-1][9])/interval);
});

test('补间只作用于短暂的重复姿态，保留全部原始帧和关节间距',()=>{
  let same=0,filled=0;
  assert.equal(frames.length,smooth.length);
  frames.forEach((points,i)=>{
    if(i&&points.every((p,j)=>p.equals(frames[i-1][j])))same++;
    else assert.equal(smooth[i],points);
    if(smooth[i]===points)return;
    filled++;
    for(const [a,b] of bones){
      const length=smooth[i][a].distanceTo(smooth[i][b]);
      assert.ok(Math.abs(points[a].distanceTo(points[b])-length)<.003);
    }
    assert.equal(Math.min(smooth[i][12].y,smooth[i][15].y),0);
  });
  assert.equal(same,316);
  assert.equal(filled,110+2*63+4);
  assert.ok(measure(4,smooth)[1].speed>0);
  assert.equal(measure(4,frames)[1].speed,0);
});

test('展臂转身使用独立的 868 帧实录，跳转点和各路曲线在各自范围内',()=>{
  const turn=takes[0];
  assert.equal(turn.frames.length,868);
  assert.equal(turn.repeated,501);
  assert.equal(turn.start,463);
  for(const take of takes){
    const {frames,smooth,cues,start}=take;
    assert.equal(frames.length,smooth.length);
    assert.equal(cues[0][0],0);
    assert.ok(cues.some(([f])=>f===start));
    cues.forEach(([f],i)=>{
      assert.ok(f<frames.length);
      if(i)assert.ok(f>cues[i-1][0]);
    });
    for(const data of [frames,smooth])for(const [i] of probes.entries()){
      const series=measure(i,data);
      assert.equal(series.length,frames.length);
      assert.ok(series.every(row=>Number.isFinite(row.tilt+row.rate+row.speed)));
    }
  }
  assert.ok(turn.frames[504][6].distanceTo(turn.frames[504][9])>.92);
});

test('转身时水平朝向跨过半圈不会跳变，展台回程不会跨片或越界',()=>{
  const take=takes[0],angles=heading(take.smooth);
  assert.equal(angles[0],0);
  assert.ok(Math.abs(angles[715]-angles[500])>70);
  for(let f=1;f<angles.length;f++){
    assert.ok(Math.abs(angles[f]-angles[f-1])<6);
    assert.ok(Math.abs(viewYaw(take,f)-viewYaw(take,f-1))<.01);
  }
  const span=take.frames.length-1-take.start;
  assert.equal(exhibitPose(0),take.smooth[take.start]);
  assert.equal(exhibitPose(span*interval),take.smooth.at(-1));
  assert.equal(exhibitPose((span+1)*interval),take.smooth.at(-2));
  assert.equal(exhibitPose(2*span*interval),exhibitPose(0));
});
