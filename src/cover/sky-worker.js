import {bakeStarryScene,bakeStarryDome} from './starry.js';

// 位图所有权直接交给主线程，避免结构化复制数 MB 的 RGBA 像素。
self.onmessage=({data:{dome,w,h}})=>{
  const result=dome?{baseCanvas:bakeStarryDome(w,h)}:bakeStarryScene(w,h);
  result.baseCanvas=result.baseCanvas.transferToImageBitmap();
  self.postMessage(result,[result.baseCanvas]);
};
