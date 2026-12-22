import * as T from 'three';
import {scales,direction,rad} from './scale.js';

// 车载框、建模和镜头共用米制位置。站房实物是一块套盘温湿度计和旁边的数显电表。
export const face={x:-.693,y:.235,z:1.325,r:.111};
export const counter={x:-.931,y:.202,z:1.326,w:.188,h:.115};
const silver=0xb6c1c7,black=0x111921,front=[Math.PI/2,0,0];
const colors=['#146fb7','#248c56','#c43736'];

function printFace(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1200;
  const c=canvas.getContext('2d');c.scale(2,2);
  c.fillStyle='#f6f7f3';c.fillRect(0,0,600,600);
  c.textAlign='center';c.textBaseline='middle';
  function text(str,x,y,size,color='#162535'){
    c.fillStyle=color;c.font='600 '+size+'px "Microsoft YaHei",Arial,sans-serif';c.fillText(str,x,y);
  }
  scales.forEach((scale,index)=>{
    const [x,y]=scale.center;
    c.save();c.translate(x,y);
    const ranges=index?[[0,40,2],[40,70,1],[70,100,0]]:[[-30,18,0],[18,26,1],[26,50,2]];
    const radius=index?98:215,thickness=index?14:32;
    for(const [a,b,t] of ranges){
      c.strokeStyle=colors[t];c.lineWidth=thickness;
      c.beginPath();c.arc(0,0,radius,direction(scale,a)*rad,direction(scale,b)*rad);c.stroke();
    }
    // 按照片中各段文字的中心位置和实际字宽排版，避免用空格分隔时汉字沿表圈散开。
    const captions=index?[[17,'干燥'],[55,'舒适湿度'],[84,'潮湿']]:
      [[-19,'防冻伤'],[1,'寒冷'],[22,'舒适温度'],[32,'炎热'],[41,'防暑']];
    for(const [value,label] of captions){
      const size=index?10:label.length===4?16:20;
      [...label].forEach((ch,i)=>{
        const offset=(i-(label.length-1)/2)*size*1.04/radius;
        const angle=direction(scale,value)*rad+(index?-offset:offset);
        c.save();c.rotate(angle);c.translate(radius,0);c.rotate(index?-Math.PI/2:Math.PI/2);
        text(ch,0,0,size,'white');c.restore();
      });
    }
    const max=index?100:50;
    for(let v=scale.min;v<=max;v+=scale.step){
      const a=direction(scale,v)*rad,major=v%10===0;
      const r=index?89:235,d=index?major?14:7:major?34:v%5===0?25:17;
      c.save();c.rotate(a);c.fillStyle='#142337';
      c.fillRect(r,-(major?1.65:1),index?-d:d,major?3.3:2);c.restore();
      const n=index?63:165;
      if(major)text(String(v),Math.cos(a)*n,Math.sin(a)*n,index?15:28);
    }
    c.restore();
  });
  text('deli 得力',300,230,25);text('温湿度计',300,364,16);text('No.9011',313,378,12);
  text('℃',470,432,28);text('温度',470,456,13);
  text('%RH',307,470,12);text('湿度',307,482,11);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  return map;
}

export function station(scene,s){
  const {x,y,z,r}=face;
  s.box(black,-.8,.031,1.218,.46,.034,.239);
  s.box(0x485869,-.8,.051,1.218,.44,.008,.22);
  for(const u of [x,counter.x]){
    s.box(black,u,.108,1.25,.033,.12,.04);
    s.box(black,u,.064,1.25,.144,.022,.09);
  }
  const d=counter;
  s.soft(black,d.x,d.y,d.z-.054,d.w,d.h,.093);
  s.box(0x45535e,d.x,d.y,d.z-.008,d.w-.013,d.h-.012,.009);
  s.box(0x151824,d.x,d.y,d.z-.003,d.w-.023,d.h-.023,.005);
  const led=document.createElement('canvas');led.width=512;led.height=256;
  const ctx=led.getContext('2d');ctx.fillStyle='#121917';ctx.fillRect(0,0,512,256);
  ctx.font='bold 118px Consolas';ctx.fillStyle='#9affaf';ctx.fillText('235.1',34,159);
  ctx.fillStyle='#eae8cf';ctx.font='bold 36px Arial';ctx.fillText('kWh',385,159);
  ctx.font='24px Consolas';ctx.fillText('ENERGY   /   01',35,51);
  ctx.fillStyle='#ff6627';ctx.fillRect(38,207,25,8);
  const display=new T.CanvasTexture(led);display.colorSpace=T.SRGBColorSpace;
  const screen=new T.Mesh(new T.PlaneGeometry(.161,.082),new T.MeshBasicMaterial({map:display}));
  screen.position.set(d.x,d.y,d.z);scene.add(screen);

  // 多层表壳、无罩金属压圈与独立针轴。比赛取下透明表盖，避免镜面反光。
  const rim=(radius,depth,color)=>{
    const m=new T.Mesh(new T.TorusGeometry(radius,.0022,10,100),new T.MeshStandardMaterial({color,metalness:.36,roughness:.28}));
    m.position.set(x,y,z+depth);scene.add(m);
  };
  s.tube(black,x,y,z-.023,r+.004,.038,front);
  s.tube(silver,x,y,z-.006,r+.003,.009,front);
  rim(r+.001,.0001,silver);rim(r-.002,.0003,0x4a535a);
  const dial=new T.Mesh(new T.CircleGeometry(r,120),new T.MeshBasicMaterial({map:printFace()}));
  dial.position.set(x,y,z);scene.add(dial);
  return scales.map(({center:[u,v]},i)=>{
    const px=x+(u-300)*r/300,py=y+(300-v)*r/300;
    const hand=new T.Group();hand.position.set(px,py,z+.0018);scene.add(hand);
    const length=i?.031:.085;
    // 指针从局部 +X 指出，短尾与长针固定为一个整体，表盘读数变化时只转动该组。
    const shape=new T.Shape();
    shape.moveTo(-.012,-.003);shape.lineTo(.011,-.0017);shape.lineTo(length,0);
    shape.lineTo(.011,.0017);shape.lineTo(-.012,.003);shape.closePath();
    const pin=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.001,bevelEnabled:false}),new T.MeshBasicMaterial({color:0x10171c}));
    hand.add(pin);s.tube(black,px,py,z+.003,.006,.004,front);
    s.tube(0xf7c57b,px,py,z+.0051,.0017,.0007,front);
    return hand;
  });
}
