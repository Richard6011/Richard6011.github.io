// 通用自由环视控制器：桌面端直接移动鼠标即可环顾，无需长按左键也不锁死光标，
// 方便随时点击 HUD 按钮与航拍地标；光标移到左右边缘时自动续转以支持无阻力 360° 环视；
// 触屏与手写笔无稳定悬停位置，仍保留主手指相对拖动并在停用时释放捕获。
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));

export function createFreeLook(canvas,{
  yaw:defaultYaw=0,
  pitch:defaultPitch=0,
  minPitch=-1.2,
  maxPitch=.9,
  mouseYaw=.0026,
  mousePitch=.0021,
  touchYaw=.0052,
  touchPitch=.0043,
  edgeZone=32,
  edgeSpeed=1.65,
  // 航拍和摩天轮共用 30 ms 平滑，保留细小手抖的缓冲，减少转向拖尾。
  smooth=.03,
  getGain=()=>1,
  onTurn
}={}){
  let active=false,touch=null,mouse=null,edge=0;
  let targetYaw=defaultYaw,targetPitch=clamp(defaultPitch,minPitch,maxPitch);
  const view={yaw:targetYaw,pitch:targetPitch};

  function clearMouse(){
    mouse=null;
    edge=0;
  }

  function updateEdge(clientX){
    const box=canvas.getBoundingClientRect?.();
    if(!box||box.width<=0){edge=0;return}
    const x=clientX-box.left;
    // 光标停在左右窄边内继续匀速转向，不必拖回中心或依赖 Pointer Lock。
    if(x<edgeZone)edge=1-Math.max(0,x)/edgeZone;
    else if(x>box.width-edgeZone)edge=(box.width-Math.min(box.width,x))/edgeZone-1;
    else edge=0;
  }

  canvas.addEventListener('pointerenter',e=>{
    if(!active||e.pointerType!=='mouse')return;
    // 从按钮或窗口外重新进入画布时先记下锚点，避免首帧产生跳变。
    mouse={x:e.clientX,y:e.clientY};
    edge=0;
  });

  canvas.addEventListener('pointerdown',e=>{
    if(!active||!e.isPrimary||e.pointerType==='mouse')return;
    if(e.target?.closest?.('button'))return;
    touch={id:e.pointerId,x:e.clientX,y:e.clientY};
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener('pointermove',e=>{
    if(!active)return;
    if(e.pointerType==='mouse'&&!touch){
      if(e.target?.closest?.('button')){clearMouse();return}
      // 刚退出步行指针锁定或首次移入画布时只记录坐标，屏蔽浏览器光标复位带来的大位移尖峰。
      if(!mouse){
        mouse={x:e.clientX,y:e.clientY};
        edge=0;
        return;
      }
      const dx=e.clientX-mouse.x,dy=e.clientY-mouse.y;
      mouse.x=e.clientX;mouse.y=e.clientY;
      if(!dx&&!dy)return;
      if(onTurn&&onTurn(dx,dy,'mouse')===false){edge=0;return}
      updateEdge(e.clientX);
      const gain=getGain();
      targetYaw-=dx*mouseYaw*gain;
      targetPitch=clamp(targetPitch-dy*mousePitch*gain,minPitch,maxPitch);
    }else if(touch?.id===e.pointerId){
      const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
      touch.x=e.clientX;touch.y=e.clientY;
      if(!dx&&!dy)return;
      if(onTurn&&onTurn(dx,dy,e.pointerType)===false)return;
      const gain=getGain();
      targetYaw-=dx*touchYaw*gain;
      targetPitch=clamp(targetPitch-dy*touchPitch*gain,minPitch,maxPitch);
    }
  });

  canvas.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse'||!touch)clearMouse();
  });

  function release(e){
    if(e.pointerId===touch?.id)touch=null;
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,release);
  if(typeof window!=='undefined'){
    window.addEventListener('blur',()=>{clearMouse();touch=null});
  }

  return {
    enable(on){
      active=on;
      clearMouse();
      const id=touch?.id;touch=null;
      if(id!=null&&canvas.hasPointerCapture?.(id))canvas.releasePointerCapture(id);
    },
    clearAnchor:clearMouse,
    syncAngles(nextYaw,nextPitch){
      view.yaw=targetYaw=nextYaw;
      view.pitch=targetPitch=clamp(nextPitch,minPitch,maxPitch);
    },
    sync(nextYaw,nextPitch){
      view.yaw=targetYaw=nextYaw;
      view.pitch=targetPitch=clamp(nextPitch,minPitch,maxPitch);
      clearMouse();
    },
    reset(){
      view.yaw=targetYaw=defaultYaw;
      view.pitch=targetPitch=clamp(defaultPitch,minPitch,maxPitch);
      clearMouse();
    },
    turn(dYaw,dPitch){
      targetYaw+=dYaw;
      targetPitch=clamp(targetPitch+dPitch,minPitch,maxPitch);
    },
    update(dt,allowEdge=true){
      if(active&&allowEdge&&edge&&dt>0){
        targetYaw+=edge*edgeSpeed*getGain()*dt;
      }
      // 按秒指数平滑，保证 60 Hz 与 144 Hz 经过相同时间到达一致视角。
      const k=dt<=0?1:1-Math.exp(-dt/smooth);
      view.yaw+=(targetYaw-view.yaw)*k;
      view.pitch+=(targetPitch-view.pitch)*k;
      return view;
    }
  };
}
