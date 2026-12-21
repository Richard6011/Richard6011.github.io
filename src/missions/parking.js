// 配置中的 ebike_video 以 20 Hz 检测，单车至少命中 6 帧才入账。
// 用模型在停车带上的位置代替视觉跟踪 ID。按横移距离推导曝光次数，
// 暂停、跳到录像末尾、加速播放都得到相同结果，不依赖显卡的帧率。
export const parkingSpeed=.36;
export const bikes=Array.from({length:7},(_,i)=>({
  x:1.684,z:-.201-i*.157,down:i===1||i===4
}));
const frameStep=parkingSpeed/20,halfWindow=.23,minHits=6;
export function parkingScan(startZ,z,down){
  // 只取中心附近 46 cm 的有效区域，两侧残缺的车身不参加计数。
  const frame=Math.max(0,Math.floor((startZ-z)/frameStep));
  const tracks=bikes.map((bike,i)=>{
    const first=Math.max(0,Math.ceil((startZ-bike.z-halfWindow)/frameStep));
    const last=Math.floor((startZ-bike.z+halfWindow)/frameStep);
    const hits=Math.max(0,Math.min(frame,last)-first+1);
    return {...bike,down:down[i],id:i+1,hits,visible:first<=frame&&frame<=last,confirmed:hits>=minHits};
  });
  const total=tracks.filter(t=>t.confirmed).length;
  const fallen=tracks.filter(t=>t.confirmed&&t.down).length;
  return {frame,tracks,total,fallen,upright:total-fallen};
}
