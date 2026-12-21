// 以灯位内归一化的 V 通道均值做排序。用百分数比较阈值，避免 0.53 - 0.30 的浮点边界误差。
// 复用实验的决策规则，输入为可控的模拟值，前端不加载神经网络。
export function classifyLight(scores, greenArea) {
  const [a,b]=[0,1,2].sort((i,j)=>scores[j]-scores[i]);
  if(scores[a]<30) return {label:'未知',reason:'最高亮度低于 30%，可能已熄灯。'};
  if(scores[a]-scores[b]<23) return {label:'未知',reason:'第一、二名相差不到 23 个百分点，无法确定哪盏灯亮。'};
  if(a===2 && greenArea<2) return {label:'未知',reason:'绿灯区域太小，亮点可能来自白色反光。'};
  return {label:['红灯','黄灯','绿灯'][a],reason:a===2?'绿灯亮度领先，绿色连通域也达标。':'该灯位亮度达标，并与其他灯位拉开了差距。'};
}

// 需要两个相邻且同色的结果。失帧、时间回退时不能沿用上次判断。
export function confirmFrame(previous, label, ms) {
  const same=previous?.label===label && ms>previous.ms && ms-previous.ms<=1500;
  return {label,ms,confirmed:label!=='未知' && same};
}

// 1280×1024 测试帧第 169 帧。框由本页人工标记，只用于演示后处理，不冒充模型预测。
export const signs=[
  {name:'晨光大厦',box:[336,244,488,295]},
  {name:'锦绣大厦',box:[803,258,951,306]}
];
export const fires=[[453,369,514,428],[323,443,374,498],[457,673,517,733],
  [852,401,903,456],[930,482,994,548],[884,640,931,696]];

// 根据楼牌高度估计楼面范围，减少楼名长短带来的窗口偏差。
// 对这张未截边的样例，保留主楼选择与火点归属的几何判据。
export function matchBuilding(anchor) {
  const ranked=signs.map(({box:[x,,r]},i)=>({i,d:Math.abs((x+r)/2560-anchor)})).sort((a,b)=>a.d-b.d);
  const [first,second]=ranked;
  if(first.d>.20 || second.d-first.d<.035)return {index:-1,hits:[]};
  const hits=fires.map(([a,b,c,d])=>{
    const x=(a+c)/2, y=(b+d)/2;
    const scores=signs.map(({box:[left,top,right,bottom]})=>{
      const h=bottom-top, span=Math.max(.58*(right-left),3*h);
      const distance=Math.abs(x-(left+right)/2);
      return y>bottom && y<=(top+bottom)/2+10.5*h && distance<=span ? distance/span : Infinity;
    });
    return scores[first.i]<Infinity && scores[second.i]-scores[first.i]>=.18;
  });
  return {index:first.i,hits};
}

// 读取自 A_left.yaml 的规划航点（米）。P11/P14 和 HOME/P20 重合，不能合并，
// 它们在任务序列中代表不同的时刻。页面按步进展示，不推测实车速度。
export const route=[
  [0,0,'起点'],[1.085,0,'判断灯色'],[2.822,0,'人物识别'],[3.404,0,'转弯'],
  [3.404,.58,'人物识别'],[3.404,1.204,'转弯'],[2.65,1.204,'双向人物识别'],
  [1.807,1.204,'转弯'],[1.807,1.828,'人物识别与灯色判断'],[1.807,3.424,'转弯'],
  [2.493,3.424,'仪表读数'],[3.404,3.424,'转弯'],[3.404,2.734,'热成像楼层定位'],
  [3.404,1.753,'人物识别'],[3.404,3.424,'返回转角'],[.633,3.424,'车牌识别'],
  [.633,2.73,'车牌和垃圾桶识别'],[.633,2.161,'楼宇与车牌识别'],[.633,1.606,'楼宇识别，开始录像'],
  [.633,0,'结束录制，统计电动车'],[0,0,'回到车位']
];
