import {Shapes,glow} from './shapes.js';
import {locations} from '../data.js';

const brass=0xd89136,cream=0xffe5b5,steel=0x25384d,glass=0x225268,coral=0xd95e3d,light=0xffe57c;
const sides=[-1,1];

// AIC 的两个楼体、楼牌和信号灯呼应项目面板的两个视觉实验。
function community(s,texture){
  for(const k of sides){
    const x=k*4.35,h=8+k*1.35;
    s.box(k<0?0xea9154:0x63b4b3,x,h/2,-6.86,4.6,h,3.9);
    s.box(cream,x,h+.15,-6.86,4.97,.41,4.33);
    s.box(steel,x,h+.55,-6.86,3.4,.55,2.75);
    s.tube(cream,x+.89,h+1.3,-6.4,.6,1.06);
    s.box(glass,x,1,-4.86,1.34,2.09,.14);
    s.box(coral,x,2.11,-4.66,2.12,.18,.68);
    for(let y=3.05;y<h-.15;y+=1.49){
      for(let i=-1;i<=1;i++){
        s.box(glass,x+i*1.31,y,-4.89,1.03,1,.13);
        s.box((i===k||y>6)?light:0x7fcacc,x+i*1.31,y,-4.81,.78,.8,.06,null,true);
        s.box(cream,x+i*1.31,y-.56,-4.77,1.16,.12,.37);
      }
    }
    // 临街路口留在岛面内，避免马路标线和环廊相交时产生闪烁。
    s.box(steel,k*3,.023,-.35,2.25,.044,8.33);
    for(let i=0;i<9;i++)s.box(cream,k*3,.054,1.13+.28*i,1.96,.012,.15);
    for(let i=0;i<4;i++)s.box(light,k*3,.053,-.14-i*1.1,.095,.012,.64);
    s.tube(steel,k*1.46,1.6,-5.37,.073,3.26);
    s.soft(steel,k*1.46,3.18,-5.37,.66,1.84,.58);
    [0xff4134,0xffb637,0x56ffc7].forEach((color,i)=>{
      const on=i===1-k;
      s.orb(on?color:0x172535,k*1.46,3.73-i*.55,-5.066,.213,.213,.092,on);
      if(on)glow(s.node,texture,color,k*1.46,3.73-i*.55,-4.89,1.24);
    });
  }
  s.box(cream,0,5.11,-7.17,4.18,.37,1.66);
  for(let i=-2;i<=2;i++)s.tube(steel,i,5.66,-6.45,.039,.78);
  s.box(steel,0,6.07,-6.45,4.2,.095,.095);
}

// 侦查赛区用条纹检查门、路径线和堆叠货箱与住宅街区区别开来。
function training(s){
  for(const k of sides){
    for(let i=0;i<2;i++){
      const z=-5.1-i*2.8;
      s.box(steel,k*3.2,2.94,z,.68,5.89,.83);
      for(let y=.6;y<5.1;y+=.95)s.box(light,k*3.2,y,z,.72,.32,.92);
      s.box(steel,0,5.84,z,7.3,.8,.88);
      s.box(0x40ffc9,0,5.69,z+.46,5.33,.143,.059,null,true);
    }
    for(let i=0;i<3;i++){
      const x=(i===1?6.68:4.98)*k,y=i>1?2.49:.84;
      s.box(0xb77038,x,y,-5.84,1.64,1.63,1.62);
      for(const j of sides){
        s.box(brass,x+.71*j,y,-4.96,.14,1.64,.1);
        s.box(cream,x,y,-4.96,.1,2.07,.08,[0,0,j*.785]);
      }
    }
    s.box(steel,k*2.47,.02,.28,.19,.033,8.47);
    for(let i=0;i<6;i++)s.box(coral,k*3,.018,.2+i*.77,.4,.025,.42);
  }
  for(let i=0;i<12;i++)s.box(i%2?0xfbf7dc:steel,i*.49-2.7,6.5,-5.14,.49,.53,.32);
}
function balanceTrack(s,texture,updates){
  // 几何轨迹与钢球共用同一个函数，避免球浮在轨道上方或切进护栏。
  const y=x=>2.88+.073*x*x;
  for(const k of sides){
    for(let i=-7;i<8;i+=.5){
      const x=i-.5;
      s.beam(k<0?steel:brass,[x,y(x),-5.85+k*.46],[x+.5,y(x+.5),-5.85+k*.46],.154);
    }
    for(let i=1;i<=7;i++)s.tube(steel,i*k,y(i)/2,-5.85,.078,y(i));
    s.ring(light,0,4.5,-7.36+k*.3,4.4,[0,0,0]);
  }
  const steelBall=new Shapes(s.node);
  steelBall.orb(coral,0,0,0,.83,.83,.83);
  steelBall.ring(light,0,0,0,.844,[0,0,0]);
  const ball=steelBall.finish();
  updates.push(t=>{
    const x=Math.sin(t*.88)*6.42;
    ball.position.set(x,y(x)+.89,-5.85);ball.rotation.z=-x/.83;
  });
}
function theatre(s,texture,updates){
  const sky=0x7affff;
  for(let i=0;i<3;i++){
    const z=-5.2-i*1.55;
    s.ring(i===1?0xffab82:sky,0,2.69,z,4.3-i*.45,[0,0,0]);
    for(const k of sides)s.tube(steel,k*(4.23-i*.48),1.62,z,.25,3.3);
  }
  for(let j=-8;j<=8;j++){
    const x=j*.87,h=5.76+Math.cos(j*1.5)*1.6;
    s.box(glass,x,h/2,-5.17,.58,h,.58);
    for(let y=1;y<h;y+=.43)s.box(j%3?sky:0xfca679,x,y,-4.85,.47,.188,.08,null,true);
  }
  const wave=new Shapes(s.node);
  for(let i=0;i<9;i++)wave.orb(sky,3*Math.sin(i*.698),0,3*Math.cos(i*.698),.11,.11,.11,true);
  const sensors=wave.finish();
  updates.push(t=>{sensors.position.y=1.65+1.13*Math.sin(t*1.5);sensors.rotation.y=t*.56});
}
function gallery(s,texture){
  for(let j=-3;j<=3;j++){
    const x=j*2.38,z=-7.6+.044*x*x,h=7.28-Math.abs(j)*.67;
    s.tube(cream,x,h/2,z,.55,h);
    for(const y of [.4,h-.43]){
      s.tube(brass,x,y,z,.77,.42);
      s.tube(steel,x,y+.16,z,.84,.16);
    }
    s.orb(light,x,h+.44,z,.42,.42,.42,true);
  }
  s.tube(steel,0,.27,0,1.71,.54);
  s.tube(brass,0,.59,0,1.5,.14);
  s.tube(steel,0,.87,0,.96,.46);
  s.tube(brass,0,1.57,0,.26,1.23);
  s.cone(brass,0,2.54,0,1.07,1.69,[0,0,Math.PI]);
  s.tube(light,0,3.41,0,1.14,.19);
  s.ring(light,0,2.65,-.29,2.5,[0,0,0]);
  for(const k of sides){
    s.ring(brass,k*.98,2.93,0,.52,[0,0,0],false);
    for(let i=0;i<7;i++)s.rock(light,k*(1.91+.24*Math.sin(i*.6)),1.36+i*.31,-.1,.31,.125,.076,[0,0,k*.78]);
  }
  glow(s.node,texture,light,0,3,0,5,.36);
}
function chalet(s,texture,updates){
  s.box(0xb3653c,0,1.98,-6.96,7.14,3.96,4.16);
  for(let i=0;i<8;i++)s.box(0xd5955c,0,4+.29*i,-6.96,7.23-i*.89,.3,4.16);
  for(const k of sides){
    s.box(0x256271,k*1.95,4.96,-6.96,5.17,.37,5.29,[0,0,-.58*k]);
    s.box(cream,k*1.95,5.16,-6.96,5.22,.18,5.28,[0,0,-.58*k]);
    s.box(cream,k*2.1,2.2,-4.8,1.83,1.88,.21);
    for(const u of sides)for(const v of sides)s.box(light,k*2.1+u*.4,2.2+v*.4,-4.67,.69,.69,.12,null,true);
    for(let j=0;j<3;j++)s.cone(j%2?0x145c54:0x3a8063,k*6,1.62+j*1.4,-5.98,1.84-j*.32,3.11);
  }
  s.box(steel,0,1.26,-4.8,1.48,2.54,.22);
  s.box(coral,-2.29,5.41,-7.48,.88,3.13,.85);
  // 用小屋前的六角灯复现「关于我」中的雪花照片。
  s.tube(steel,0,.25,0,1.75,.5);s.tube(brass,0,.54,0,1.62,.11);
  const snow=new Shapes(s.node);
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3,point=(d,u)=>[d*Math.cos(a)-u*Math.sin(a),d*Math.sin(a)+u*Math.cos(a),0];
    snow.beam(light,point(0,0),point(1.26,0),.057,true);
    for(const k of sides)for(const d of [.33,.75])snow.beam(cream,point(d,0),point(d+.24,k*.29),.041,true);
  }
  const flake=snow.finish();flake.position.y=2;
  updates.push(t=>flake.rotation.z=t*.17);
  glow(s.node,texture,light,0,2,0,5,.5);
}

const scenes={aic:community,robo:training,ws63:theatre,ball:balanceTrack,about:chalet,awards:gallery};
export function districts(scene,texture,updates){
  for(const p of locations){
    // 局部 +Z 面向中心，主布景在 -Z 侧，前方给访客留下可绕行展台的空间。
    const s=new Shapes(scene);
    s.node.position.set(p.x,0,p.z);s.node.rotation.y=-p.angle;
    scenes[p.id](s,texture,updates);
    s.finish(true);
  }
}
