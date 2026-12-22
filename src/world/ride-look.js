// 乘车时视线以车窗中央为基准。鼠标移动即可环顾，保留自由光标用来点下车、地图等按钮。
const center=-.215, maxPan=1.24, down=-.53, up=.56;
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));

export function rideLook(canvas){
  let active=false,touch=null,pan=0,tilt=center;
  const view={pan,tilt};

  canvas.addEventListener('pointerdown',e=>{
    // 触屏和笔没有稳定的悬停位置，用单指相对位移，抬手后停在当前角度。
    if(!active||e.pointerType==='mouse'||!e.isPrimary)return;
    touch={id:e.pointerId,x:e.clientX,y:e.clientY};
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if(!active)return;
    if(e.pointerType==='mouse'&&!touch){
      // 用窗口比例避免不同分辨率下转速不一致。中心留小段死区，移回中心就能看正前方。
      const box=canvas.getBoundingClientRect();
      if(!box.width||!box.height)return;
      const x=axis((e.clientX-box.left)/box.width);
      const y=axis((e.clientY-box.top)/box.height);
      pan=-x*maxPan;
      // 座位比广场高，初始视线略向下，向上、向下分别映射到车窗的可视范围。
      tilt=center-y*(y<0?up-center:center-down);
    }else if(touch?.id===e.pointerId){
      pan=clamp(pan-(e.clientX-touch.x)*.005,-maxPan,maxPan);
      tilt=clamp(tilt-(e.clientY-touch.y)*.004,down,up);
      touch.x=e.clientX;touch.y=e.clientY;
    }
  });
  function release(e){
    if(e.pointerId===touch?.id)touch=null;
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,release);
  return {
    enable(on){
      active=on;
      const id=touch?.id;touch=null;
      if(id!=null&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
    },
    reset(){
      view.pan=pan=0;view.tilt=tilt=center;
    },
    update(dt){
      // 指数平滑按秒计算，60 和 144 Hz 的跟随响应一致。只平滑视线，车厢转弯不会拖影。
      const k=1-Math.exp(-dt/.075);
      view.pan+=(pan-view.pan)*k;
      view.tilt+=(tilt-view.tilt)*k;
      return view;
    }
  };
}

function axis(fraction){
  const delta=fraction*2-1;
  return Math.sign(delta)*clamp((Math.abs(delta)-.04)/.96,0,1);
}
