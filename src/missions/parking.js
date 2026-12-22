// 配置中的 ebike_video 以 20 Hz 检测，单车至少命中 6 帧才入账。
// 用模型在停车带上的位置代替视觉跟踪 ID。按横移距离推导曝光次数，
// 暂停、跳到录像末尾、加速播放都得到相同结果，不依赖显卡的帧率。
export const parkingSpeed=.36;
export const bikes=Array.from({length:7},(_,i)=>({
  x:1.684,z:-.201-i*.157,down:i===1||i===4
}));
const frameStep=parkingSpeed/20,halfWindow=.23,minHits=6;
// 实车以 ByteTrack 提供跟踪 ID，演示保留固定物料 ID，单独复现 0.5 秒加权姿态投票。
export function poseVote(votes,previous=null){
  const scores=[0,0],counts=[0,0];
  for(const [fallen,score] of votes.slice(-10)){
    if(score<.35)continue;
    const i=Number(fallen);scores[i]+=score;counts[i]++;
  }
  const winner=Number(scores[1]>scores[0]),ratio=scores[winner]/(scores[0]+scores[1]||1);
  const accepted=counts[winner]>=3&&ratio>=(previous===null?.6:.75);
  return {pose:accepted?!!winner:previous,ratio};
}
export function parkingScan(startZ,z,down,noise=0){
  // 只取中心附近 46 cm 的有效区域，两侧残缺的车身不参加计数。
  const frame=Math.max(0,Math.floor((startZ-z)/frameStep));
  const tracks=bikes.map((bike,i)=>{
    const first=Math.max(0,Math.ceil((startZ-bike.z-halfWindow)/frameStep));
    const last=Math.floor((startZ-bike.z+halfWindow)/frameStep);
    const hits=Math.max(0,Math.min(frame,last)-first+1);
    // 周期性插入同分误检以观察姿态改判。按采集帧重算，跳转和加速不改变投票结果。
    const votes=[];
    let state={pose:null,ratio:0};
    for(let j=0;j<hits;j++){
      const wrong=(j*7+i*3)%10<noise;
      votes.push([wrong?!down[i]:down[i],.89]);
      state=poseVote(votes,state.pose);
    }
    return {...bike,down:down[i],...state,id:i+1,hits,visible:first<=frame&&frame<=last,confirmed:hits>=minHits};
  });
  const total=tracks.filter(t=>t.confirmed).length;
  const fallen=tracks.filter(t=>t.confirmed&&t.pose===true).length;
  const unknown=tracks.filter(t=>t.confirmed&&t.pose===null).length;
  return {frame,tracks,total,fallen,unknown,upright:total-fallen-unknown};
}
