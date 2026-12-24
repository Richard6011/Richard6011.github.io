import * as T from 'three';
import {Shapes} from '../world/shapes.js';
import {board,cable} from './vehicles.js';

const ink=0x15212a,gold=0xd5a559,metal=0xb9c6cf;
const axle=[Math.PI/2,0,0],sides=[-1,1];
export const deck=.104,pivot=deck+.072,lens=deck+.226;

// 合照及视频 15.4 s、18.8 s 可见两层黑板、铜柱、侧屏及前端循迹阵列。
// 以 25 cm 白槽为比例尺，层高和遮挡处的器件布局按外观估算。
export function chassis(parent){
  const s=new Shapes(parent);s.node.userData.precise=true;
  s.soft(ink,0,.043,0,.32,.008,.181);
  const wheels=[];
  for(const k of sides){
    for(const x of [-.149,-.048,.053,.148]){
      const z=k*.082;
      s.tube(gold,x,.073,z,.0036,.054);
      for(const y of [.048,.099])s.tube(metal,x,y,z,.005,.004);
    }
    const x=-.108;
    s.tube(0x687681,x,.034,k*.067,.018,.059,axle);
    s.tube(gold,x,.034,k*.089,.006,.046,axle);
    const wheel=new Shapes(parent);
    wheel.node.position.set(x,.034,.102*k);
    wheel.tube(0x111720,0,0,0,.034,.024,axle);
    wheel.tube(0x404855,0,0,k*.012,.024,.003,axle);
    wheel.tube(0x0e1822,0,0,k*.014,.02,.003,axle);
    for(let i=0;i<28;i++){
      const a=i*Math.PI/14;
      wheel.box(0x222b33,.033*Math.sin(a),.033*Math.cos(a),0,.003,.002,.024,[0,0,-a]);
      if(i%2===0)wheel.box(0x56616d,.013*Math.sin(a),.013*Math.cos(a),.016*k,.002,.015,.002,[0,0,-a]);
    }
    wheel.tube(metal,0,0,k*.017,.005,.003,axle);
    wheels.push(wheel.finish());
    // 前端低位导轮和传感器分开，阵列的检测面朝赛道。
    s.tube(gold,.109,.031,.061*k,.005,.023);
    s.tube(ink,.109,.013,.061*k,.013,.017,axle);
    s.box(0x77828e,.151,.023,k*.031,.012,.038,.004);
    cable(s,k>0?0x2474bb:0xb73524,[[.065,.06,.038*k],[.118,.073,.057*k],[.166,.058,.029*k],[.17,.016,.027*k]]);
  }
  s.box(0x272f37,-.043,.065,0,.094,.031,.076);
  for(const x of [-.073,-.016])s.box(0x49667e,x,.081,0,.01,.003,.077);
  board(s,.064,.057,0,.082,.071,0x186656);
  s.box(0x284374,.164,.012,0,.027,.004,.094);
  for(let j=-4;j<=4;j++){
    s.box(ink,.173,.009,j*.01,.009,.005,.006);
    s.box(j===0?0x345dff:j===-4?0xff303f:metal,.172,.015,j*.01,.005,.003,.004,null,true);
  }
  s.finish();
  return distance=>{for(const wheel of wheels)wheel.rotation.z=-distance/.034};
}

export function topPlate(s){
  s.soft(ink,0,deck-.004,0,.323,.008,.184);
  for(let i=-15;i<=15;i++)for(let j=-8;j<=8;j++){
    const fixed=Math.abs(j)===8&&(Math.abs(i)===15||Math.abs(i)===5);
    s.tube(fixed?metal:0x070a0d,i*.01,deck,j*.01,fixed?.0033:.00195,fixed?.003:.0005);
  }
  for(const k of sides){
    const x=-.097,z=.056*k;
    for(const u of sides)for(const v of sides)s.tube(gold,x+.034*u,deck+.007,z+.021*v,.0024,.014);
    board(s,x,deck+.015,z,.083,.058,k<0?0xddeae5:0x1a8175);
    if(k<0){
      // 视觉板下的叠层接插件和网口。
      s.box(0x425565,x,deck+.004,z,.077,.003,.053);
      for(const dx of [-.026,0,.026])s.box(metal,x+dx,deck+.024,z-.022,.021,.015,.018);
    }
    for(let j=0;j<4;j++)cable(s,[0xf1ce4f,0x275582,0xffffff,0xc83921][j],[
      [x+.028,deck+.022,z+j*.003],[-.04,deck+.042+j*.003,z-.009*k],
      [-.036,deck+.017,.089*k],[-.031,.082,.094*k],[.046,.071,.051*k]],.0012);
  }
}

// 侧屏跟随仿真读数，文字按 10 Hz 更新，避免静止时反复上传纹理。
export function telemetryScreen(s){
  s.soft(ink,.021,.073,.107,.148,.092,.014);
  for(const k of sides)for(const j of sides)s.tube(metal,.021+.068*k,.073+.04*j,.115,.002,.003,axle);
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=288;
  const ctx=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  const screen=new T.Mesh(new T.PlaneGeometry(.13,.074),new T.MeshBasicMaterial({map}));
  screen.position.set(.021,.073,.115);s.node.add(screen);
  let last='';
  return state=>{
    const key=Math.floor(state.t*10)+'/'+state.x.toFixed(1)+'/'+state.goal;
    if(key===last)return;
    last=key;
    ctx.fillStyle='#102230';ctx.fillRect(0,0,512,288);
    ctx.font='bold 32px Consolas';ctx.fillStyle='#ecf7fc';ctx.fillText('TRACK  /  '+state.t.toFixed(1)+' s',25,48);
    ctx.fillStyle='#47f3ce';ctx.font='bold 64px Consolas';ctx.fillText(state.x.toFixed(2)+' cm',24,133);
    ctx.fillStyle='#7893a6';ctx.fillRect(28,194,456,8);
    ctx.fillStyle='#ffb339';ctx.fillRect(252+state.goal*18,170,8,56);
    ctx.fillStyle='#60fff0';ctx.beginPath();ctx.arc(256+state.x*18,198,15,0,Math.PI*2);ctx.fill();
    ctx.font='24px Consolas';ctx.fillText('A             0             B',32,263);
    map.needsUpdate=true;
  };
}
