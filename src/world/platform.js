import * as T from 'three';
import { Shapes,glow,random } from './shapes.js';
import { layout,gardens,steps,paths } from './physics.js';
import { fountain } from './fountain.js';
import { locations } from '../data.js';

const brass=0xcc9044,metal=0x27445a,cream=0xffe5ac,light=0xffefac;
const circle=Math.PI*2;

// 在水平面画真实圆环。实体外沿由圆柱支撑，地面装饰不参与行走判定。
function annulus(parent,r,w,y,color,lit=false){
  const band=new T.Mesh(new T.RingGeometry(r-w/2,r+w/2,144),
    lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}));
  band.rotation.x=-Math.PI/2;band.position.y=y;parent.add(band);
}
// 环廊步道采用温润深胡桃木拼花纹理+零星飘落花瓣，压住地面明度并衬托暖色灯光。
function ringBoardwalk(parent,r,w){
  const c=document.createElement('canvas');c.width=c.height=1024;
  const ctx=c.getContext('2d'),rand=random(409);
  ctx.fillStyle='#5c3d2b';ctx.fillRect(0,0,1024,1024);
  for(let y=0;y<1024;y+=32){
    ctx.fillStyle=['#7b533b','#865b41','#6f4a34','#80563d'][Math.floor(rand()*4)];
    ctx.fillRect(0,y+1.5,1024,29);
    ctx.fillStyle='rgba(32,18,10,.34)';ctx.fillRect(0,y,1024,2);
    for(let x=0;x<1024;x+=128){
      const off=(y/32)%2?64:0;
      ctx.fillStyle='rgba(28,15,9,.32)';ctx.fillRect((x+off)%1024,y,2,32);
    }
  }
  for(let i=0;i<2600;i++){
    ctx.fillStyle=i%2?'rgba(255,226,184,.08)':'rgba(30,16,8,.09)';
    ctx.fillRect(rand()*1024,rand()*1024,12+rand()*34,1.2);
  }
  // 零星飘落在木栈道上的樱粉与金枫小花瓣
  for(let i=0;i<90;i++){
    ctx.fillStyle=i%2?'rgba(255,176,174,.58)':'rgba(255,204,116,.55)';
    ctx.beginPath();ctx.ellipse(rand()*1024,rand()*1024,3.5,1.8,rand()*Math.PI,0,Math.PI*2);ctx.fill();
  }
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(9,9);map.anisotropy=8;
  const band=new T.Mesh(new T.RingGeometry(r-w/2,r+w/2,160),
    new T.MeshStandardMaterial({map,roughness:.82,metalness:.06}));
  band.rotation.x=-Math.PI/2;band.position.y=0;band.receiveShadow=true;parent.add(band);
}
// 六个展区站点圆盘共享一张高清深蓝烫金星盘纹理，彻底告别单调纯色圆饼。
function islandAstrolabeTexture(){
  const c=document.createElement('canvas');c.width=c.height=1024;
  const ctx=c.getContext('2d'),cx=512,cy=512;
  ctx.fillStyle='#19354a';ctx.fillRect(0,0,1024,1024);
  const g=ctx.createRadialGradient(cx,cy,40,cx,cy,500);
  g.addColorStop(0,'#234863');g.addColorStop(.68,'#19364c');g.addColorStop(1,'#12283a');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,508,0,Math.PI*2);ctx.fill();
  // 同心金线罗盘环与放射星芒
  ctx.strokeStyle='#d4a052';
  for(const [rad,lw,alpha] of [[490,6,.85],[456,2,.45],[360,4,.75],[240,3,.6],[120,2,.55]]){
    ctx.globalAlpha=alpha;ctx.lineWidth=lw;
    ctx.beginPath();ctx.arc(cx,cy,rad,0,Math.PI*2);ctx.stroke();
  }
  ctx.globalAlpha=.42;ctx.lineWidth=2;
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,inner=i%3===0?120:360;
    ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*inner,cy+Math.sin(a)*inner);
    ctx.lineTo(cx+Math.cos(a)*490,cy+Math.sin(a)*490);ctx.stroke();
  }
  // 中心八角星纹
  ctx.globalAlpha=.52;ctx.lineWidth=2.5;
  ctx.beginPath();
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,rad=i%2?155:355;
    ctx[i?'lineTo':'moveTo'](cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);
  }
  ctx.closePath();ctx.stroke();
  ctx.globalAlpha=1;
  const tex=new T.CanvasTexture(c);
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
  return tex;
}
// 广场与环廊之间的六座「星轨浮空花岛」+ 跨桥暖金串灯，彻底填补六块扇形空洞区域。
function floatingGarden(s,placeLamp,r,i,a){
  const rad=28.8, x=Math.sin(a)*rad, z=Math.cos(a)*rad;
  s.tube(metal,x,-.42,z,3.6,.82);
  s.cone(0x52616e,x,-3.9,z,3.45,6.2,[0,0,Math.PI]);
  s.tube(brass,x,.02,z,3.66,.12);
  s.tube(0x3a6f54,x,.14,z,3.46,.16);
  // 岛心高杆暖灯 + 围绕小花丛
  placeLamp(x,z,3.65);
  const colors=i%2?[0xf78c8b,0xffb7a8,0xffe0a8,0xeb6778]:[0xe89b3c,0xffc952,0xdf7e46,0xfbe17e];
  // 在岛屿偏外侧种一株丰茂樱花/金枫树，树冠下悬垂四盏小纸灯笼
  const tx=x+Math.sin(a)*1.35, tz=z+Math.cos(a)*1.35;
  s.beam(0x633e2b,[tx,.18,tz],[tx+.18,2.65,tz+.12],.22);
  for(let j=0;j<10;j++){
    const ka=j*circle/10,px=tx+Math.sin(ka)*1.35,pz=tz+Math.cos(ka)*1.35;
    s.rock(colors[j%4],px,3.15+r()*.95,pz,.88+r()*.5,.72+r()*.42,.95,[r(),r(),r()]);
    if(j%2===0){
      const bx=x+Math.sin(ka)*2.45,bz=z+Math.cos(ka)*2.45;
      s.rock(j%4?0x377250:0x528d5b,bx,.46,bz,.62,.42,.62);
      s.rock(colors[(j+1)%4],bx,.76,bz,.22,.18,.22);
    }
  }
  s.rock(colors[1],tx,4.35,tz,1.35,1.1,1.35);
  for(let j=0;j<4;j++){
    const la=j*Math.PI/2+.4,lx=tx+Math.sin(la)*1.45,lz=tz+Math.cos(la)*1.45;
    s.beam(metal,[lx,2.95,lz],[lx,2.45,lz],.014);
    s.tube(0xff9c4a,lx,2.28,lz,.13,.28,null,true);
  }
  // 从浮空花岛向左右两侧的辐射桥灯柱牵引抛物线暖金串灯，把全园连成璀璨星芒网
  for(const side of [-1,1]){
    const bridgeA=a+side*(Math.PI/6);
    const v=[Math.sin(bridgeA),Math.cos(bridgeA)];
    const u=-side*3.24;
    const endX=v[0]*27.66-v[1]*u, endZ=v[1]*27.66+v[0]*u;
    let prev;
    for(let j=0;j<=14;j++){
      const t=j/14;
      const px=x+(endX-x)*t, pz=z+(endZ-z)*t;
      const py=3.65+(3.48-3.65)*t-1.15*Math.sin(t*Math.PI);
      if(prev)s.beam(metal,prev,[px,py,pz],.014);
      if(j>0&&j<14&&j%2===0)s.orb(light,px,py-.065,pz,.092,.12,.092,true);
      prev=[px,py,pz];
    }
  }
}
// 环廊外沿观景休憩点：长椅、黄铜望远镜或铁艺花箱，全部贴靠 r=40.15..40.4 栏杆边缘，不挤占步道。
function promenadeFurniture(s,a,variant,tint){
  const sin=Math.sin(a),cos=Math.cos(a);
  const place=(rad,tang)=>[sin*rad+cos*tang,cos*rad-sin*tang];
  if(variant==='bench'){
    // 复古木质观景长椅（靠外护栏，椅背朝外、座位面朝广场）
    const [bx,bz]=place(40.12,0);
    const [rx,rz]=place(40.36,0);
    s.box(0xb66c3e,bx,.46,bz,2.1,.09,.56,[0,a,0]);
    s.box(0xcf824e,rx,.82,rz,2.1,.34,.08,[0,a,0]);
    for(const k of [-.82,.82]){
      const [lx,lz]=place(40.12,k);
      s.box(metal,lx,.24,lz,.08,.48,.52,[0,a,0]);
      const [ax,az]=place(40.36,k);
      s.box(metal,ax,.64,az,.08,.46,.08,[0,a,0]);
    }
    // 长椅两侧贴边矮花箱
    for(const k of [-1.48,1.48]){
      const [px,pz]=place(40.18,k);
      s.box(metal,px,.3,pz,.56,.58,.56,[0,a,0]);
      s.box(brass,px,.61,pz,.62,.06,.62,[0,a,0]);
      s.rock(0x4c8754,px,.78,pz,.36,.28,.36);
      s.rock(tint,px,.95,pz,.16,.14,.16);
    }
  }else if(variant==='scope'){
    // 朝向云海与远景天际线的复古黄铜单筒望远镜
    const [tx,tz]=place(40.28,0);
    s.tube(metal,tx,.08,tz,.24,.14);
    s.tube(metal,tx,.68,tz,.065,1.16);
    s.tube(brass,tx,1.26,tz,.095,.12);
    const [b1x,b1z]=place(40.08,0), [b2x,b2z]=place(40.78,0);
    s.beam(brass,[b1x,1.3,b1z],[b2x,1.42,b2z],.085);
    s.beam(metal,[b2x,1.42,b2z],[b2x+sin*.26,1.46,b2z+cos*.26],.11);
    s.orb(0x9be9ff,b2x+sin*.28,1.46,b2z+cos*.28,.09,.09,.09,true);
  }else if(variant==='arch'){
    // 环廊跨道铁艺观景拱门（净空高 4.4m，立柱在护栏线上，完全不挡行走）
    const rIn=35.34, rOut=40.62;
    for(const rad of [rIn,rOut]){
      const [px,pz]=place(rad,0);
      s.tube(metal,px,2.18,pz,.115,4.36);
      s.tube(brass,px,.42,pz,.17,.14);
      s.tube(brass,px,4.05,pz,.16,.12);
      s.orb(light,px,4.48,pz,.14,.14,.14,true);
    }
    const [ax,az]=place(38,0);
    s.box(metal,ax,4.32,az,.24,.24,5.48,[0,a,0]);
    s.box(brass,ax,4.48,az,.16,.09,5.56,[0,a,0]);
    // 拱门悬垂暖色串灯，形成浪漫的通道光框
    for(let j=-4;j<=4;j++){
      const rad=38+j*.56;
      const [lx,lz]=place(rad,0);
      const drop=.42*Math.cos(j*Math.PI/9);
      s.orb(light,lx,4.16-drop,lz,.085,.11,.085,true);
    }
  }
}
function lamp(s,x,z,high=3.35){
  s.tube(metal,x,high*.5,z,.076,high);
  s.tube(metal,x,.27,z,.185,.54);
  s.tube(brass,x,.54,z,.205,.084);
  s.tube(brass,x,high-.33,z,.29,.085);
  s.tube(light,x,high,z,.225,.63,null,true);
  s.cone(metal,x,high+.46,z,.415,.39);
  s.orb(brass,x,high+.7,z,.067,.1,.067);
  for(const k of [-1,1])s.tube(metal,x+.22*k,high,z,.025,.67);
}

// 广场的六组花坛隔开直通桥。花树和可跳的圆台共享碰撞表中的实际位置。
function grove(s,p,r,i){
  const {x,z}=p;
  s.tube(metal,x,.27,z,2.24,.54);s.tube(brass,x,.51,z,2.28,.1);
  s.tube(0x739249,x,.59,z,2.2,.12);
  s.beam(0x704832,[x,.5,z],[x+.32,3.5,z+.11],.29);
  const colors=i%2?[0xfa977e,0xf5957c,0xffbc85,0xec6f71]:[0xe5973e,0xffbf49,0xb0af4c,0xf7cf57];
  for(let j=0;j<12;j++){
    const a=j*circle/12,px=x+Math.sin(a)*1.66,pz=z+Math.cos(a)*1.66;
    s.beam(0x684339,[x+.24,2.28,z],[px,4.12,pz],.081);
    s.rock(colors[j%4],px,4+r()*1.27,pz,1+r(),.89+r()*.66,1.48,[r(),r(),r()]);
    s.rock(colors[(j+1)%4],x+Math.sin(a)*.99,5.53+r()*.73,z+Math.cos(a)*.99,1.45,1.47,1.29);
    s.rock(j%2?0x8ca637:0x427a50,px,.87,pz,.73,.53,.69);
    for(let k=0;k<3;k++)s.rock(k===1?0xff9572:0xffefa7,px+r()-.5,1.27+r()*.3,pz+r()-.5,.13,.13,.13);
    // 树冠下方悬垂四盏暖橘小纸灯笼，为广场树影增添温柔夜色氛围
    if(j%3===0){
      const lx=x+Math.sin(a)*1.82,lz=z+Math.cos(a)*1.82;
      s.beam(metal,[lx,3.45,lz],[lx,2.82,lz],.015);
      s.tube(0xff9c4a,lx,2.62,lz,.14,.3,null,true);
    }
  }
}
function compass(scene,s,texture,updates){
  // 黄金轨道仪是全区找方向的地标。外框静止，内框与小行星绕不同轴转动。
  s.tube(metal,0,.22,0,3.46,.44);
  s.tube(cream,0,.45,0,3.5,.092);
  s.tube(0x40afc4,0,.505,0,3.17,.025);
  s.tube(brass,0,.79,0,1.4,.63);
  s.tube(metal,0,1.09,0,1.48,.23);
  s.tube(cream,0,1.23,0,1.25,.08);
  const dial=new Shapes(scene);
  dial.orb(0xffcf55,0,0,0,1.06,1.06,1.06,true);
  dial.ring(0xfff4bc,0,0,0,1.36,[0,0,0]);
  for(const k of [-1,1]){
    dial.ring(0xffdd80,0,0,0,2.42,[1.32,0,k*.43]);
    dial.ring(brass,0,0,0,2.75,[.2,k*.76,0],false);
  }
  for(let i=0;i<20;i++){
    const a=i*circle/20;
    dial.rock(i%3===0?0xff892c:0xffef96,2.46*Math.sin(a),.9*Math.sin(a),2.46*Math.cos(a),i%5===0?.24:.08,.14,.14,null,true);
  }
  const mover=dial.finish();mover.position.y=4;
  glow(scene,texture,0xffca56,0,4,0,9,.78);
  fountain(scene,s,updates);
  updates.push(t=>{mover.rotation.y=t*.31;mover.rotation.x=Math.sin(t*.56)*.17});
}

export function platform(scene,texture,updates){
  const s=new Shapes(scene),r=random(735),lamps=[];
  function placeLamp(x,z,h){lamp(s,x,z,h);lamps.push(x,h,z)}
  s.tube(metal,0,-1.04,0,layout.plaza,2.02);
  // 使用深蓝星盘底座封顶，让广场暖光、花树和喷泉色彩更突出。
  const cap=new T.Mesh(new T.CircleGeometry(layout.plaza,144),new T.MeshStandardMaterial({color:0x19344a,roughness:.88}));
  cap.rotation.x=-Math.PI/2;scene.add(cap);
  for(const [d,w,c] of [[4.65,.28,brass],[5.05,.12,metal],[7.72,1.85,0x21445d],[8.95,.14,brass],[11.75,.18,brass],[12.4,.4,metal],[17,.3,brass],[18,1.15,0x224660],[19,.15,brass],[20,.51,metal]]){
    annulus(scene,d,w,.012,c);
  }
  ringBoardwalk(scene,layout.ring,layout.ringWidth);
  for(const k of [-1,1]){
    annulus(scene,layout.ring+k*2.54,.27,.016,metal);
    annulus(scene,layout.ring+k*2.26,.08,.018,brass);
  }
  const ringTints=[0xf38842,0x298478,0xe5ac3c,0x9b4738,0x317b78,0x487fba];
  for(let i=0;i<120;i++){
    const a=i*circle/120,x=Math.sin(a),z=Math.cos(a);
    s.box(i%5?brass:metal,x*5.77,.02,z*5.77,.07,.02,i%5?.33:1.04,[0,a,0]);
    s.box(0xac8050,x*17.9,.019,z*17.9,.034,.012,7.85,[0,a,0]);
    s.box(0x6f5645,38*x,.012,38*z,.03,.025,5.5,[0,a,0]);
    s.box(metal,38*x,-.41,38*z,2.15,.77,5.65,[0,a,0]);
    // 广场星轨微光铆钉，夜晚沿着内圆盘勾勒柔和金线
    if(i%4===0)s.orb(light,x*11.75,.04,z*11.75,.065,.03,.065,true);
    // 每隔六十度留出步道，轨道边缘的护栏不横穿桥面。
    if(i%20>=3&&i%20<=17){
      const b=a+circle/120;
      for(const d of [20.29,35.32,40.65]){
        if(d===40.65&&(i%20<=5||i%20>=15||(i>=27&&i<=32)||(i>=48&&i<=50)))continue;
        s.tube(metal,d*x,.49,d*z,.058,1);
        s.beam(brass,[d*x,1,d*z],[d*Math.sin(b),1,d*Math.cos(b)],.07);
      }
      // 环廊内沿悬挂暖色小串灯（仅在连续栏杆段，不横穿桥口）
      if(i%20>=4&&i%20<=15&&i%2===0){
        const midA=a+circle/240;
        s.orb(light,35.32*Math.sin(midA),1.28,35.32*Math.cos(midA),.075,.09,.075,true);
      }
    }
    const seg=Math.floor(i/20), mod=i%20;
    const isGalleryGap=i>=26&&i<=34;
    if(mod===10){
      // 东侧门厅与东北侧摩天轮小路均从环廊外沿开口，路灯与观景拱门避开两处入口。
      if(i!==30&&i!==50){
        placeLamp(x*40.2,z*40.2,4.3);
        promenadeFurniture(s,a,'arch',ringTints[seg]);
      }
      s.tube(metal,x*38,-9,z*38,.8,17);
    }else if(!isGalleryGap&&mod===7){
      promenadeFurniture(s,a,'bench',ringTints[seg]);
    }else if(!isGalleryGap&&mod===13){
      promenadeFurniture(s,a,'scope',ringTints[seg]);
    }
  }
  const islandTex=islandAstrolabeTexture();
  const islandMat=new T.MeshStandardMaterial({map:islandTex,roughness:.84,metalness:.1});
  for(const [i,v] of paths.entries()){
    const p=locations[i],a=-p.angle;
    const local=(d,u)=>[v.x*d-v.z*u,v.z*d+v.x*u];
    const bridge=(c,d,u,y,w,h,len,lit=false)=>{
      const [x,z]=local(d,u);s.box(c,x,y,z,w,h,len,[0,a,0],lit);
    };
    bridge(metal,27.5,0,-.53,6.7,.92,16.5);
    // 桥面采用深胡桃木交替板条 + 中轴发光星芒菱形导引地灯，步入栈桥即有仪式感
    for(let j=0;j<32;j++)bridge(j%2?0x7b533b:0x8b5f44,20+j*.5,0,-.041,6.58,.08,.485);
    for(let j=0;j<6;j++){
      const [dx,dz]=local(21.2+j*2.55,0);
      s.box(brass,dx,.012,dz,.62,.018,.62,[0,a+Math.PI/4,0]);
      s.box(light,dx,.02,dz,.34,.016,.34,[0,a+Math.PI/4,0],true);
    }
    // 不同颜色的引导线延伸到对应的站点，不看文字也能找到刚走过的桥。
    const tint=[0xf38842,0x298478,0xe5ac3c,0x9b4738,0x317b78,0x487fba][i];
    for(const k of [-1,1]){
      bridge(tint,27.5,k*2.48,.014,.28,.02,15.03);
      for(const y of [.4,1.02])bridge(metal,27.86,k*3.2,y,.11,.11,15.8);
      bridge(light,27.86,k*3.2,1.09,.116,.035,15.78,true);
      bridge(brass,28,k*2.78,.005,.102,.021,15.25);
      // 桥栏外侧悬挂低矮花槽与小花簇（位于 u=±3.52 护栏之外，完全不占步行宽度）
      bridge(metal,27.5,k*3.52,.36,.52,.44,13.6);
      bridge(brass,27.5,k*3.52,.59,.56,.06,13.7);
      for(let f=0;f<9;f++){
        const [fx,fz]=local(21.5+f*1.5,k*3.52);
        s.rock(f%2?0x3a7a52:0x52925e,fx,.76,fz,.34,.24,.46);
        s.rock(f%3===0?0xffefb5:f%2?0xff9494:tint,fx,.96,fz,.14,.12,.14);
      }
      for(let n=0;n<9;n++)bridge(metal,20+n*1.93,k*3.2,.54,.12,1.09,.12);
      for(const d of [19.55,27.66,35.4]){
        const [x,z]=local(d,k*3.24);placeLamp(x,z,3.48);
      }
      const [x,z]=local(12.55,4.45*k);placeLamp(x,z,3.7);
      // 灯柱上的竖旗颜色与桥面一致。向外挑出，不侵占可行走宽度。
      bridge(brass,19.55,k*3.99,3.13,1.67,.076,.08);
      bridge(tint,19.55,k*4.03,2.21,1.23,1.78,.066);
      for(const d of [19.505,19.595]){
        bridge(cream,d,k*4.03,1.61,1.23,.066,.022);
        bridge(cream,d,k*4.03,2.37,.51,.51,.025);
        bridge(tint,d+(d>19.55 ? .023 : -.023),k*4.03,2.37,.29,.29,.027);
      }
      // 沿桥布置灯串，灯线跌度在两个支点之间由抛物线给出。
      let prev;
      for(let j=0;j<=30;j++){
        const d=19.55+j*.528, [u,w]=local(d,k*3.24);
        const h=4.12-.97*Math.sin(j*Math.PI/15)**2;
        if(prev)s.beam(metal,prev,[u,h,w],.016);
        if(j%2===0)s.orb(light,u,h-.073,w,.097,.14,.097,true);
        prev=[u,h,w];
      }
    }
    // 站点的底座略低于环廊避免闪纹，星盘圆盘置于黄铜边沿之上 3mm 确保金线完整可见。
    s.tube(metal,p.x,-.78,p.z,11.85,1.47);
    s.tube(brass,p.x,-.045,p.z,11.88,.08);
    s.cone(0x5d6770,p.x,-8.2,p.z,11.82,14,[0,0,Math.PI]);
    const deck=new T.Mesh(new T.CircleGeometry(11.76,72),islandMat);
    deck.rotation.x=-Math.PI/2;deck.rotation.z=p.angle;deck.position.set(p.x,.003,p.z);
    deck.receiveShadow=true;scene.add(deck);
    s.ring(cream,p.x,.018,p.z,8.61,undefined,false);
    // 在相邻两座桥之间的扇形空域放置浮空花园小岛与跨桥灯串
    floatingGarden(s,placeLamp,r,i,p.angle+Math.PI/6);
  }
  gardens.forEach((p,i)=>grove(s,p,r,i));
  for(const {x,z,radius,height} of steps){
    s.tube(metal,x,height/2,z,radius,height);
    s.tube(brass,x,height-.076,z,radius+.018,.08);
    s.tube(cream,x,height,z,radius,.036);
    s.ring(brass,x,height+.024,z,.69,undefined,false);
  }
  compass(scene,s,texture,updates);s.finish(true);
  const pos=new Float32Array(360*3);
  for(let i=0;i<pos.length;i+=3)pos.set([r()*90-45,r()*12,r()*90-45],i);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
  scene.add(new T.Points(geo,new T.PointsMaterial({map:texture,size:.21,color:light,transparent:true,depthWrite:false})));
  updates.push((t,dt)=>{
    for(let i=0;i<pos.length;i+=3){
      pos[i]+=Math.sin(i+t)*dt*.41;pos[i+1]-=.35*dt;
      if(pos[i+1]<0)pos[i+1]+=12;
    }
    geo.attributes.position.needsUpdate=true;
  });
  return lamps;
}
