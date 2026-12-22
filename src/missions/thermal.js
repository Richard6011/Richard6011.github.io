// D 楼使用 32×24 热阵列。模拟楼面已经与热图对齐，每层占 4 行，中间 20 列对应楼体。
const width=32,height=24,threshold=25;
export function heatFrame(floor,peak){
  const y0=(6-floor)*4+1.5;
  return Float32Array.from({length:width*height},(_,i)=>{
    const x=i%width,y=Math.floor(i/width);
    // 楼外和楼内各加一个孤立高温点，演示为什么只看最大温度容易误报。
    if(i===5*width+3||i===2*width+7)return 44;
    return 22+(peak-22)*Math.exp(-((x-16)**2/38+(y-y0)**2/3.4));
  });
}
export function hotFloors(values){
  const seen=new Uint8Array(values.length),rows=Array.from({length:6},(_,i)=>({floor:6-i,sum:0,blobs:0}));
  const inside=i=>i>=0&&i<values.length&&i%width>=6&&i%width<26;
  for(let i=0;i<values.length;i++){
    if(!inside(i))continue;
    rows[Math.floor(i/128)].sum+=values[i];
    if(seen[i]||values[i]<threshold)continue;
    // 四邻域连通，重心按像素中心归属楼层，跨界热斑只分给一个楼层。
    const q=[i];seen[i]=1;
    let y=0;
    for(let j=0;j<q.length;j++){
      const p=q[j];y+=Math.floor(p/width)+.5;
      for(const n of [p-1,p+1,p-width,p+width]){
        if(inside(n)&&!seen[n]&&values[n]>=threshold){q.push(n);seen[n]=1}
      }
    }
    if(q.length>=2)rows[Math.floor(y/q.length/4)].blobs++;
  }
  return rows.map(r=>({...r,mean:r.sum/80,hot:r.blobs>0&&r.sum/80>=threshold}));
}
export function renderHeat(canvas,values,rows){
  const c=canvas.getContext('2d');
  c.fillStyle='#081622';c.fillRect(0,0,560,288);
  values.forEach((v,i)=>{
    c.fillStyle='hsl('+Math.max(0,217-(v-22)*13)+',85%,52%)';
    c.fillRect(i%width*12,Math.floor(i/width)*12,12,12);
  });
  c.font='20px Consolas';
  rows.forEach(({hot,floor,mean},i)=>{
    c.strokeStyle=c.fillStyle=hot?'#ffcd61':'#d0e6f0';
    c.lineWidth=hot?4:1;c.strokeRect(72,48*i,240,48);
    c.fillText(floor+'F  '+mean.toFixed(1)+' °C',401,48*i+31);
  });
}

// 刻度从左下起顺时针跨 270°，指针在局部 +Y 方向。避开 ±π 的跳变，按刻线分辨率取整。
export function gauge(angle,limit,tick){
  const sweep=135-Math.atan2(Math.sin(angle),Math.cos(angle))*180/Math.PI;
  return {sweep,value:sweep<0||sweep>270?null:Math.round(sweep/270*limit/tick)*tick};
}
