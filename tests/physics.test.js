import {test} from 'node:test';
import assert from 'node:assert/strict';
import {locations,hub} from '../src/data.js';
import {spawn,motion,layout,steps,advance,queueJump,floorAt,lookAngle} from '../src/world/physics.js';

// 同一条走法覆盖不同帧率，防止换成高刷显示器后移动变快、碰撞穿透或起跳高度变化。
const near=(a,b,eps=1e-6)=>assert.ok(Math.abs(a-b)<eps,`${a} 与 ${b} 相差过大`);
const stand=(p,dt,hold=false)=>advance(p,dt,0,0,motion.walk,hold);

test('步行、冲刺、摇杆速度和斜向输入的实际距离',()=>{
  for(const speed of [4.65,8.4,6.2]){
    const p=spawn();
    Object.assign(p,{x:0,z:28});
    near(advance(p,.2,1,1,speed,false),speed*.2);
    near(advance(p,.2,0,.4,speed,false),speed*.2*.4);
  }
});
test('从首页出生点按住 W 可以直达 AIC 互动范围',()=>{
  for(const hz of [15,30,60,144]){
    for(const speed of [motion.walk,motion.run]){
      const p=spawn();
      const ticks=Math.ceil(51*hz/speed);
      for(let i=0;i<ticks;i++)advance(p,1/hz,-Math.sin(p.yaw),-Math.cos(p.yaw),speed,false);
      const aic=locations[0];
      assert.ok(Math.hypot(p.x-aic.x,p.z-aic.z)<6);
      assert.ok(p.ground);
    }
  }
});
test('六座桥和外环连续，传送位置朝向各自展台',()=>{
  for(const site of [hub,...locations]){
    const p=spawn(site);
    assert.equal(floorAt(p.x,p.z),0);
    if(site===hub)continue;
    near((site.x-p.x)*Math.cos(p.yaw)-(site.z-p.z)*Math.sin(p.yaw),0);
    for(let d=4;d<43.5;d+=.085)assert.equal(floorAt(site.x*d/46,site.z*d/46),0,site.id);
  }
  for(let a=0;a<6.29;a+=.006)assert.equal(floorAt(Math.sin(a)*layout.ring,Math.cos(a)*layout.ring),0);
});
test('高帧率和低帧率起跳最高约 2.33 米，两次按键不会空中连跳',()=>{
  for(const hz of [20,60,144]){
    const p=spawn();queueJump(p);
    let peak=0;
    for(let i=0;i<hz;i++){
      if(i===Math.floor(hz/3))queueJump(p);
      stand(p,1/hz);peak=Math.max(p.y,peak);
    }
    near(peak,motion.jump**2/(2*motion.gravity),.01);
    assert.equal(p.y,0);assert.equal(p.ground,true);
  }
});
test('长按连跳，提前 0.12 秒按空格可在落地后起跳',()=>{
  const p=spawn();
  stand(p,1.05,true);
  assert.ok(p.y>0&&p.vy>0);
  const q=spawn();queueJump(q);stand(q,.85);queueJump(q);stand(q,.19);
  assert.ok(q.y>0&&q.vy>0);
});
test('台阶能挡住步行，起跳可以在台面落地；桥侧跳跃不会掉出地图',()=>{
  const rung=steps.find(p=>Math.abs(p.z)<.01&&p.x>0);
  const p={...spawn(),x:rung.x-2,z:0};
  advance(p,.4,1,0,4.65,false);
  assert.ok(p.x<=rung.x-rung.radius);
  queueJump(p);
  advance(p,.23,1,0,4.65,false);
  stand(p,1);
  near(p.y,rung.height);
  const q={...spawn(),x:0,z:-28};
  advance(q,2,1,0,motion.run,true);
  assert.ok(q.x>2.85&&q.x<layout.bridge/2);
  assert.equal(floorAt(q.x,q.z),0);
});
test('小幅鼠标移动使用原始灵敏度，极端偏移限制在可控转角内',()=>{
  const [x,y]=lookAngle(10,-12,1.25,1/60);
  near(x,10*.0018*1.25);near(y,-12*.00135*1.25);
  const [dx,dy]=lookAngle(5000,5000,2,1/60);
  assert.ok(dx<=8.4/60&&dy<=3.6/60+.00001);
});

test('高刷下沿广场圆弧外沿与 60° 斜桥护栏贴边滑行速度平稳无锯齿抖动',()=>{
  const r=layout.plaza-layout.body-.01;
  const cases=[
    {x:r*Math.cos(Math.PI/4),z:r*Math.sin(Math.PI/4),vx:-.5,vz:.9},
    {x:Math.sin(Math.PI/3)*28+Math.cos(Math.PI/3)*2.97,z:-Math.cos(Math.PI/3)*28+Math.sin(Math.PI/3)*2.97,
      vx:Math.sin(Math.PI/3)+Math.cos(Math.PI/3)*.3,vz:-Math.cos(Math.PI/3)+Math.sin(Math.PI/3)*.3}
  ];
  for(const c of cases){
    const p={...spawn(),x:c.x,z:c.z};
    const speeds=[];
    for(let i=0;i<30;i++)speeds.push(advance(p,1/180,c.vx,c.vz,motion.walk,false)*180);
    const maxJump=Math.max(...speeds.slice(1).map((s,i)=>Math.abs(s-speeds[i])));
    assert.ok(maxJump<.35,`贴边滑行帧间速度跳变过大: ${maxJump}`);
    assert.ok(Math.min(...speeds)>3.5,'贴边滑行不应骤降卡顿');
    assert.equal(floorAt(p.x,p.z),0);
  }
});

test('竖屏起点在花坛外，摇杆持续前推可沿喷泉侧面进入北桥并抵达 AIC',()=>{
  for(const hz of [15,30,60,144]){
    const p=spawn(hub,true);
    assert.equal(floorAt(p.x,p.z),0);
    const ticks=Math.ceil(57*hz/motion.touch);
    for(let i=0;i<ticks;i++){
      advance(p,1/hz,-Math.sin(p.yaw),-Math.cos(p.yaw),motion.touch,false);
      assert.ok(p.ground&&p.y===0);
    }
    assert.ok(Math.hypot(p.x-locations[0].x,p.z-locations[0].z)<6);
  }
});
