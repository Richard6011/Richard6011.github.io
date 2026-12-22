import {interval} from './record.js';

// 坐标轴、曲线和点击定位共用一组边距，手机缩放后仍可在同一刻度跳转。
export function motionPlot(canvas,seek){
  const c=canvas.getContext('2d'),left=66,right=canvas.width-20,top=21,bottom=canvas.height-42;
  // 换动作时帧数不同，时间轴、曲线和点击定位必须在同一遍绘制中切换。
  let last=1;
  const x=i=>left+i*(right-left)/last,y=a=>bottom-a*(bottom-top)/180;
  canvas.onclick=e=>{
    const px=(e.clientX-canvas.getBoundingClientRect().left)*canvas.width/canvas.clientWidth;
    seek(Math.round(last*(px-left)/(right-left)));
  };
  return (series,frame)=>{
    last=series.length-1;
    c.fillStyle='#081925';c.fillRect(0,0,canvas.width,canvas.height);
    c.font='21px Consolas';c.fillStyle='#9cbccc';c.textAlign='right';c.lineWidth=1;
    for(const a of [0,90,180]){
      c.fillText(a+'°',left-9,y(a)+6);
      c.strokeStyle='#2e5062';c.beginPath();c.moveTo(left,y(a));c.lineTo(right,y(a));c.stroke();
    }
    c.textAlign='center';
    const step=last*interval>12?3:2;
    for(let t=0;t<=last*interval;t+=step)c.fillText(t+'s',x(t/interval),bottom+29);
    c.fillStyle='#ffd579';c.fillRect(x(frame)-1,top,2,bottom-top);
    for(const [key,color] of [['tilt','#54e3d0'],['flex','#bda5ff']]){
      if(series[frame][key]==null)continue;
      c.beginPath();c.strokeStyle=color;c.lineWidth=3;
      series.forEach((row,i)=>c.lineTo(x(i),y(row[key])));c.stroke();
      c.beginPath();c.fillStyle=color;c.arc(x(frame),y(series[frame][key]),6,0,Math.PI*2);c.fill();
    }
  };
}
