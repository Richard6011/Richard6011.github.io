import * as T from 'three';

// 灯光都贴在模型的局部坐标系里，换机位时自然缩短、遮挡，无需全屏泛光后处理。
function luminous(map,opacity=1){
  return new T.MeshBasicMaterial({
    map,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false
  });
}

// 将车窗内的暖光、窗帘与座椅烘在一张长条贴图里，每节车厢只增加一个面。
function cabinStrip(){
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=112;
  const c=canvas.getContext('2d');
  // 部分能运行 WebGL 2 的旧浏览器还没有 roundRect，保留直角窗降级。
  const rect=(...args)=>{c.beginPath();(c.roundRect??c.rect).call(c,...args)};
  for(let i=0;i<8;i++){
    const x=i*128+10;
    c.save();
    rect(x,4,108,104,12);c.clip();
    const g=c.createLinearGradient(0,4,0,108);
    const warm=i!==2&&i!==6;
    g.addColorStop(0,warm?'#ffae47':'#447eca');
    g.addColorStop(.13,warm?'#fff0ba':'#87b3ff');
    g.addColorStop(.7,warm?'#d97631':'#213865');
    g.addColorStop(1,'#492b24');
    c.fillStyle=g;c.fillRect(x,0,108,112);
    c.fillStyle='#28132796';c.fillRect(x+8,0,8,112);c.fillRect(x+92,0,10,112);
    c.fillStyle='#170f1ed9';
    for(const dx of [0,68]){
      rect(x+dx,74-6*(i%3),38,50,10);c.fill();
    }
    c.fillStyle='#ffefda38';
    c.beginPath();c.moveTo(x+58,0);c.lineTo(x+80,0);c.lineTo(x+32,108);c.lineTo(x+10,108);c.fill();
    c.restore();
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  return map;
}

// 光束宽度沿轨道增加，亮度向远处和两侧衰减。一张柔边纹理复用给两盏前灯。
function beamTexture(){
  const canvas=document.createElement('canvas');
  canvas.width=128;canvas.height=256;
  const c=canvas.getContext('2d');
  for(let y=0;y<256;y++){
    const t=y/256,r=9+55*t;
    const g=c.createLinearGradient(64-r,0,64+r,0);
    g.addColorStop(0,'#ffad4200');g.addColorStop(.5,'#ffe5a2');g.addColorStop(1,'#ffad4200');
    c.fillStyle=g;c.globalAlpha=(1-t)**1.8;c.fillRect(0,y,128,1);
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  return map;
}

export function trainLights(halo){
  const glass=luminous(cabinStrip()),pane=new T.PlaneGeometry(8.488,.86);
  const beam=luminous(beamTexture()),pool=luminous(halo);
  pool.color.set(0xffb758);
  const flare=new T.SpriteMaterial({map:halo,color:0xffcf7a,transparent:true,
    blending:T.AdditiveBlending,depthWrite:false,fog:false});
  return {
    install(car,lead){
      const windows=new T.Mesh(pane,glass);
      windows.rotation.y=Math.PI/2;
      windows.position.set(1.65,2.64,0);car.add(windows);
      if(!lead)return;
      const rays=new T.PlaneGeometry(3.4,8);
      // 光束从车灯向下俯照约 12°，在约八米处与桥面衔接。
      rays.translate(0,-4,0);rays.rotateX(-Math.PI/2+.21);
      const spill=new T.PlaneGeometry(2.8,8);
      spill.rotateX(-Math.PI/2);
      for(const side of [-1,1]){
        const x=side*1.091;
        const shaft=new T.Mesh(rays,beam);
        shaft.position.set(x,1.72,5.25);car.add(shaft);
        const reflection=new T.Mesh(spill,pool);
        reflection.position.set(x,.05,9);car.add(reflection);
        const streak=new T.Sprite(flare);
        streak.position.set(x,1.72,5.33);streak.scale.set(3.5,.16,1);car.add(streak);
      }
    },
    setSky(i){
      glass.opacity=[.06,.46,.72][i];
      beam.opacity=[0,.22,.58][i];
      pool.opacity=[0,.18,.48][i];
      beam.visible=pool.visible=i!==0;
      flare.opacity=[.16,.52,.86][i];
    }
  };
}
