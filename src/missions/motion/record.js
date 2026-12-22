import * as T from 'three';

// BVH 已离线完成父子变换。一次解码成米，避免播放时解码轨迹、计算夹角反复分配向量。
export const bones=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[3,7],[7,8],[8,9],[0,10],[10,11],[11,12],[0,13],[13,14],[14,15]];
export const probes=[1,4,5,7,8,10,11,13,14];
export const names=['胸部','左上臂','左前臂','右上臂','右前臂','左大腿','左小腿','右大腿','右小腿'];
export const interval=1/60;
export function decode(clip){
  const bytes=Uint8Array.from(atob(clip.points),c=>c.charCodeAt(0)),raw=new DataView(bytes.buffer);
  // 导出器将帧间隔保留七位小数。拒绝误导入其他帧率，以免跳转、速度和曲线出现时间偏移。
  if(Math.abs(interval-clip.seconds)>1e-6||clip.joints.length!==16||bytes.length!==clip.frames*16*6){
    throw new Error('动捕数据与 60 Hz、16 骨点的回放格式不匹配');
  }
  return Array.from({length:clip.frames},(_,f)=>clip.joints.map((_,j)=>{
    const offset=(f*clip.joints.length+j)*6;
    return new T.Vector3(...[0,2,4].map(i=>raw.getInt16(offset+i,true)/1000));
  }));
}

// 逐段处理完全重复的骨架，不跨文件补间。仅填补不超过 100 ms 的短间隔，
// 较长停顿可能是静止或丢帧，保留原记录，末帧也不向开头插值。
export function interpolate(source){
  const result=source.slice(),maxGap=Math.round(.1/interval);
  let last=0;
  for(let i=1;i<source.length;i++){
    const a=source[last],b=source[i];
    if(a.every((p,j)=>p.equals(b[j])))continue;
    if(i-last<=maxGap)for(let j=last+1;j<i;j++){
      const t=(j-last)/(i-last);
      const pose=[a[0].clone().lerp(b[0],t)];
      // 按父子顺序分别插值骨段方向与长度。直接混合世界坐标会让弯曲时的手臂变短。
      for(const [parent,child] of bones){
        const u=a[child].clone().sub(a[parent]),v=b[child].clone().sub(b[parent]);
        const length=T.MathUtils.lerp(u.length(),v.length(),t);
        pose[child]=u.normalize().lerp(v.normalize(),t).setLength(length).add(pose[parent]);
      }
      // 两脚交替承重时以较低的脚重新对地，整个人平移，保持所有骨长。
      const floor=Math.min(pose[12].y,pose[15].y);
      for(const p of pose)p.y-=floor;
      result[j]=pose;
    }
    last=i;
  }
  return result;
}

// 倾角以竖直向上为零，屈曲角以肢体伸直为零。两者的参考方向不同，不能互相替代。
export function measure(probe,source){
  const [a,b]=bones[probes[probe]],up=new T.Vector3(0,1,0);
  const start=probe?bones[probes[probe%2?probe:probe-1]][0]:0;
  const vector=(points,j)=>new T.Vector3().subVectors(points[j+1],points[j]);
  const deg=T.MathUtils.radToDeg;
  return source.map((points,i)=>{
    const prev=source[Math.max(0,i-1)],v=vector(points,a);
    return {
      tilt:deg(v.angleTo(up)),
      flex:probe?deg(vector(points,start).angleTo(vector(points,start+1))):null,
      rate:deg(v.angleTo(vector(prev,a)))/interval,
      speed:points[b].distanceTo(prev[b])/interval
    };
  });
}
