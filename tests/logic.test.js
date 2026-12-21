import {test} from 'node:test';
import assert from 'node:assert/strict';
import {classifyLight,confirmFrame,matchBuilding,route} from '../src/logic.js';

test('火点只归属主楼，中心有歧义时不播报',()=>{
  assert.deepEqual(matchBuilding(.32),{index:0,hits:[true,true,true,false,false,false]});
  assert.equal(matchBuilding(.5).index,-1);
  assert.deepEqual(matchBuilding(.69),{index:1,hits:[false,false,false,true,true,true]});
});
test('灯色判定包含亮度、亮度差与绿色连通域边界',()=>{
  assert.equal(classifyLight([29,5,1],30).label,'未知');
  assert.equal(classifyLight([30,7,1],0).label,'红灯');
  assert.equal(classifyLight([18,40,0],0).label,'未知');
  assert.equal(classifyLight([6,8,31],1).label,'未知');
  assert.equal(classifyLight([6,8,31],2).label,'绿灯');
});
test('连续同色确认，不跨断流和未知帧',()=>{
  const prev=confirmFrame(null,'红灯',200);
  assert.equal(prev.confirmed,false);
  assert.equal(confirmFrame(prev,'红灯',500).confirmed,true);
  assert.equal(confirmFrame(prev,'绿灯',600).confirmed,false);
  assert.equal(confirmFrame(prev,'红灯',1701).confirmed,false);
  assert.equal(confirmFrame(prev,'红灯',100).confirmed,false);
  assert.equal(confirmFrame({label:'未知',ms:500},'未知',600).confirmed,false);
});
test('规划图保留起点与二十个航点，末点回车位',()=>{
  assert.equal(route.length,21);
  assert.deepEqual(route[0].slice(0,2),route[20].slice(0,2));
})
