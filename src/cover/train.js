import * as T from 'three';
import {Shapes,glow,glowTexture} from '../world/shapes.js';
import {isCoarsePointer,textureAnisotropy} from '../world/resolution.js';
import {trainLights} from './lights.js';

const red=0xe9361d,orange=0xff792b,ivory=0xfff5d6,steel=0x203854,black=0x0b2034,glass=0x14456a;
const xAxis=[0,0,Math.PI/2],zAxis=[Math.PI/2,0,0];
export const radius=76;
// 列车和轨道共用相同的圆心与切线，长车厢在弯道内侧略有悬伸。
function onTrack(node,d){
  const a=d/radius;
  node.position.set(radius*(1-Math.cos(a)),0,radius*Math.sin(a));
  node.rotation.y=a;
}

function destination(parent,x,y,z,w,h,text,bg,fg,side=false){
  // 桌面端用 1024×256 + 8× 各向异性保证斜视清晰，移动端用 512×128 + 4× 节省显存带宽。
  const coarse=isCoarsePointer(),scale=coarse?1:2;
  const panel=document.createElement('canvas');panel.width=512*scale;panel.height=128*scale;
  const c=panel.getContext('2d');
  c.fillStyle=bg;c.fillRect(0,0,panel.width,panel.height);
  c.textAlign='center';c.textBaseline='middle';
  c.fillStyle=fg;c.font='bold '+(82*scale)+'px "Microsoft Yahei",sans-serif';c.fillText(text,256*scale,68*scale,495*scale);
  const map=new T.CanvasTexture(panel);map.colorSpace=T.SRGBColorSpace;map.anisotropy=textureAnisotropy(coarse);
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));
  mesh.position.set(x,y,z);if(side)mesh.rotation.y=Math.PI/2;
  parent.add(mesh);
}

// 驾驶室的圆角外壳、窗框、转向架和架空受电弓分层安装，以近距离观看为准。
function cab(s,halo){
  s.soft(ivory,0,2.04,4.18,3.22,3.18,1.32);
  s.soft(red,0,1.42,4.49,3.25,1.47,1.17);
  s.soft(orange,0,1.31,4.58,3.26,.19,1.03);
  s.soft(ivory,0,1.18,4.59,3.22,.105,1.04);
  s.soft(steel,0,.78,4.42,3.19,.42,1.1);
  s.soft(black,0,.56,4.58,2.58,.34,.53);
  s.box(steel,0,.74,5.03,.54,.33,.55);
  s.box(black,0,.74,5.31,.65,.28,.09);
  s.soft(steel,0,2.79,4.779,3.03,1.47,.34,[-.095,0,0]);
  for(const k of [-1,1]){
    s.soft(glass,k*.697,2.62,4.948,1.27,1.01,.082,[-.095,0,0]);
    s.box(0x32709b,k*.697,2.8,4.978,1.19,.44,.018,[-.095,0,0]);
    // 挡风玻璃窄斜光带，避开下方雨刷。复用车身实例批次，无额外贴图。
    for(const [shift,w] of [[0,.1],[.135,.034]]){
      s.box(0x5682ad,k*.697+.14+shift,2.8,4.985,w,.52,.013,[-.095,0,-.56]);
    }
    s.beam(black,[k*.275,2.16,5.052],[k*.95,2.48,5.025],.018);
    s.beam(black,[k*.67,2.26,5.043],[k*1.14,2.63,5.005],.023);
    s.beam(steel,[k*1.45,3.12,4.31],[k*1.91,3.08,4.36],.037);
    s.soft(steel,k*1.89,2.9,4.39,.16,.34,.23);
    for(const [d,r,c] of [[5.05,.285,steel],[5.104,.232,ivory],[5.146,.195,0xffec99],[5.19,.149,0xfffdec]]){
      s.tube(c,k*1.091,1.72,d,r,.068,zAxis,d>5.13);
    }
    glow(s.node,halo,0xffcb54,k*1.091,1.72,5.36,2.18,.85);
    s.orb(0xff5030,k*1.29,3.31,4.91,.066,.063,.047,true);
    for(let j=0;j<3;j++)s.box(ivory,k*(.47+.058*j),1.58+j*.072,5.088,.38+.094*j,.04,.044);
  }
  s.tube(ivory,0,1.68,5.117,.255,.05,zAxis);
  s.tube(red,0,1.68,5.16,.196,.05,zAxis);
  s.rock(0xfff3b7,0,1.68,5.2,.086,.149,.041,[0,0,.1],true);
  destination(s.node,0,3.328,4.919,1.53,.327,'云 海 号','#091928','#ffd672');
  destination(s.node,1.608,1.842,3.249,1.01,.218,'LEVI   01','#c33127','#fff5d6',true);
}
export function train(scene){
  const cars=[],halo=glowTexture(),lights=trainLights(halo);
  for(let j=0;j<7;j++){
    const s=new Shapes(scene);
    s.soft(ivory,0,2.08,0,3.15,3.06,9.3);
    s.soft(steel,0,.77,0,2.99,.52,9.33);
    s.soft(red,0,1.39,0,3.168,1.386,9.33);
    s.soft(0x909ca4,0,3.567,0,2.84,.26,8.73);
    s.soft(ivory,0,3.719,-.31,2.33,.31,3.49);
    for(let i=0;i<10;i++)s.box(steel,0,3.882,-1.7+i*.26,1.96,.036,.106);
    s.box(0x303a4b,0,2,-4.74,2.68,2.65,.48);
    for(const k of [-1,1]){
      const edge=k*1.58;
      s.box(orange,edge,1.32,0,.031,.17,8.79);
      s.box(ivory,edge,1.17,0,.036,.069,8.79);
      s.box(steel,edge,2.635,0,.03,1.03,8.77);
      s.box(red,edge,3.414,0,.012,.08,8.44);
      for(let i=0;i<8;i++){
        const z=(i-3.5)*1.061;
        s.soft(i%3===0?0x26638b:glass,edge*1.012,2.64,z,.074,.876,.962);
        s.box(0x4f8db0,edge*1.038,2.917,z,.012,.164,.82);
        s.box(0xffdb87,edge*1.038,2.29,z,.013,.047,.82,null,true);
        s.box(ivory,edge*1.014,2.635,z-.52,.041,1.03,.073);
      }
      for(const m of [-1,1]){
        const z=m*3.72;
        s.box(steel,edge*1.007,2.08,z-0.511,.052,2.55,.027);
        s.box(steel,edge*1.007,2.08,z+0.511,.052,2.55,.027);
        s.box(steel,edge*1.017,1.782,z+.345,.041,.28,.049);
        s.box(steel,k*1.37,.693,z,.55,.11,1.14);
        s.box(black,k,.47,m*2.92,.55,.52,2.72);
        for(const d of [-.704,.704]){
          const p=m*2.92+d;
          s.tube(black,k*1.04,.427,p,.408,.36,xAxis);
          s.tube(0x536074,k*1.24,.427,p,.311,.055,xAxis);
          s.tube(black,k*1.29,.427,p,.175,.08,xAxis);
          s.tube(0xbdab8e,k*1.33,.427,p,.089,.085,xAxis);
        }
      }
      s.box(black,k*.88,.465,0,.73,.475,2.5);
      if(j%2===1){
        s.beam(steel,[k*.61,3.74,2.19],[k*.61,4.37,3.19],.041);
        s.beam(steel,[k*.61,4.37,3.19],[k*.61,4.97,2.22],.041);
        s.box(black,0,4.98,2.22,2.12,.079,.16);
      }
    }
    if(j===0)cab(s,halo);
    const car=s.finish();onTrack(car,-9.76*j);cars.push(car);
    lights.install(car,j===0);
  }
  return {
    setSky:lights.setSky,
    update:t=>cars.forEach((car,i)=>{car.position.y=.019*Math.sin(t*3.2-i*.7);car.rotation.z=.007*Math.sin(t*1.6-i*.37)})
  };
}

export function viaduct(scene){
  const s=new Shapes(scene);s.node.position.x=radius;
  const n=480,step=2*Math.PI/n;
  // 镜头固定跟随车头，桥面每 12 段循环一次。保留车尾之后的延伸段和
  // 近端一整周期余量，避免把背后几百段桥墩一起送入同一批实例绘制。
  for(let i=-96;i<=48;i++){
    const a=i*step;
    function block(c,x,y,w,h,len,lit=false){
      s.box(c,-Math.cos(a)*(radius-x),y,Math.sin(a)*(radius-x),w,h,len,[0,a,0],lit);
    }
    block(0x354c66,0,-.54,4.51,.592,1.04);
    block(0x61829a,0,-1.26,3.9,.924,1.036);
    block(0x253d60,0,-1.691,4.27,.182,1.042);
    block(0x43383c,0,-.207,2.96,.176,.34);
    for(const k of [-1,1]){
      block(0xafb6b5,k*1.069,-.062,.138,.147,1.03);
      block(0xf8d9a8,k*2.245,-.369,.129,.167,1.042);
      // 周期与桥墩间隔整除，桥面循环时不会错灯或闪烁。
      block(0xffb357,k*2.292,-.338,.055,.051,1.042,true);
      if(i%3===0)block(0xffe9ae,k*2.245,-.24,.13,.075,.39,true);
      block(0x1a3750,k*1.971,-1.194,.106,.86,.115);
      if(i%12===0){
        block(0xf7d7ab,k*2.25,-.59,.145,.415,.335);
        block(0xdab28f,k*1.499,-12,.55,21,2.35);
      }
    }
    if(i%12===0){
      block(0xc79d7a,0,-12,3.21,21,2.56);
      block(0xfde1b4,0,-1.87,4.375,.55,4.09);
      block(0xe8b881,0,-2.44,3.85,.78,3.37);
    }
  }
  const track=s.finish();
  return t=>track.rotation.y=-(t*5.6)% (radius*step*12)/radius;
}
