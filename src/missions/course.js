// 赛题图 2、3、6、7，单位为米。800 mm 是草坪净宽，另加 200 mm 车道才是中心距。
// 图上方对应 -Z，面向场内观察时左右反转。编号与板端一致，0_J 不计作 RFID 巡逻点。
export const lane=.2;
export const nodes={'0_0':[0,-2.1],'0_J':[0,-1.9],'1_2':[-.5,-1.9],'1_3':[.5,-1.9]};
export const edges=[['0_0','0_J'],['0_J','1_2'],['0_J','1_3']];
export const stops=['1_2','2_1','3_1','4_1','5_1','5_2','5_3','5_4','4_4','3_4','2_4','1_3'];
export const edgeKey=(a,b)=>a<b?a+'~'+b:b+'~'+a;
export const tunnels=new Set();
for(let r=2;r<=5;r++)for(let c=1;c<=4;c++){
  const name=r+'_'+c;
  nodes[name]=[c-2.5,r-2.9];
  if(c>1)edges.push([r+'_'+(c-1),name]);
  if(c===3)tunnels.add(edgeKey(r+'_2',name));
  if(r>2||c===2||c===3)edges.push([(r-1)+'_'+c,name]);
}
export function segment(a,b){
  const [x,z]=nodes[a],[u,v]=nodes[b];
  return {x:(x+u)/2,z:(z+v)/2,length:Math.hypot(x-u,z-v),yaw:Math.atan2(u-x,v-z),id:edgeKey(a,b)};
}

// 场地全景中有一座涵洞侧放在草坪上。按规则补齐八处，牌面用匿名示例，位置不作为比赛记录。
export const culverts=[
  ['1_2','2_2'],['2_3','3_3'],['3_3','3_4'],['3_4','4_4'],
  ['3_1','4_1'],['5_1','5_2'],['4_2','5_2'],['4_3','5_3']
].map(([a,b],i)=>({...segment(a,b),a,b,number:i+1,kind:'涵洞',
  cards:[{type:'人物',id:[8,6,3,10,9,5,4,2][i]},{type:'刀具',id:[7,1,5,10,9,2,3,6][i]}]
}));
export const obstacles=[
  ['2_2','2_1','施工牌'],['4_1','5_1','禁入牌'],['3_4','2_4','栅栏']
].map(([a,b,kind])=>({...segment(a,b),a,b,kind}));

// 先连通巡逻点，再从最近的入口补扫未经过的路段，涵洞和路障的实际位置不传给规划器。
// 按距离加转弯代价搜索，同一节点从不同方向进入的后续代价不同，必须分别保存。
function shortest(start,goal,closed,initialYaw){
  const queue=[{at:start,cost:0,path:[start],yaw:initialYaw}],seen=new Set();
  while(queue.length){
    queue.sort((a,b)=>a.cost-b.cost);
    const {at,cost,path,yaw}=queue.shift();
    if(goal(at))return path;
    const state=at+'/'+yaw;
    if(seen.has(state))continue;
    seen.add(state);
    for(const edge of edges){
      if(!edge.includes(at)||closed.has(edgeKey(...edge)))continue;
      const next=edge[0]===at?edge[1]:edge[0],road=segment(at,next);
      const turn=Math.acos(Math.cos(yaw-road.yaw));
      queue.push({at:next,path:[...path,next],yaw:road.yaw,cost:cost+road.length+.14*turn});
    }
  }
  throw new Error('剩余赛道不连通');
}
export function plan(closed=new Set(),passed=['0_0']){
  const route=[...passed],covered=new Set(closed);
  for(let i=1;i<route.length;i++)covered.add(edgeKey(route[i-1],route[i]));
  function append(to){covered.add(edgeKey(route.at(-1),to));route.push(to)}
  function connect(goal){
    const yaw=route.length>1?segment(route.at(-2),route.at(-1)).yaw:0;
    shortest(route.at(-1),goal,closed,yaw).slice(1).forEach(append);
  }
  // 绕行可能先经过后面的标签，例如去 ② 时先经过 ③。已经读过的点无需为了编号顺序额外往返。
  for(const target of stops)if(!route.includes(target))connect(n=>n===target);
  while(covered.size<edges.length){
    const todo=edges.filter(e=>!covered.has(edgeKey(...e)));
    connect(n=>todo.some(e=>e.includes(n)));
    const here=route.at(-1);
    append(todo.find(e=>e.includes(here)).find(n=>n!==here));
  }
  connect(n=>n==='0_0');
  return route;
}
