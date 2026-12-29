import workerSource from './sky-worker.js?inline';
import {bakeStarryScene,bakeStarryDome} from './starry.js';

// 首页和广场各只在首次展示或尺寸改变时请求。完成即释放线程，避免常驻两套大画布。
export async function paintNight(w,h,dome=false){
  if(typeof Worker!=='undefined'&&typeof OffscreenCanvas!=='undefined'){
    let url,worker;
    try{
      url=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'}));
      worker=new Worker(url);
      return await new Promise((resolve,reject)=>{
        worker.onmessage=e=>resolve(e.data);
        worker.onerror=worker.onmessageerror=reject;
        worker.postMessage({w,h,dome});
      });
    }catch{
      // 个别内嵌浏览器有 OffscreenCanvas 但禁用 Blob 或缺少 2D 上下文。
    }finally{
      worker?.terminate();
      if(url)URL.revokeObjectURL(url);
    }
  }
  return dome?{baseCanvas:bakeStarryDome(w,h)}:bakeStarryScene(w,h);
}

export async function paintDome(width){
  const {baseCanvas}=await paintNight(width,width/2,true);
  // WebGL 对 ImageBitmap 忽略 flipY，统一转回 CanvasTexture 的坐标方向。
  if(!baseCanvas.close)return baseCanvas;
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=width/2;
  canvas.getContext('2d').drawImage(baseCanvas,0,0);
  baseCanvas.close();
  return canvas;
}
