// 涵洞内用匿名图卡替代选手和原始人脸库。三维墙面、取景画布和匹配器读取同一张二值图。
// 以轮廓和五官区别人物，以刀背、刀柄和刃宽区别刀具。编号只标在模板库中，查询不传编号。
export const size=64;
function silhouette(type,id){
  const mask=new Uint8Array(size*size);
  for(let i=0;i<mask.length;i++){
    const x=i%size-32,y=Math.floor(i/size)-32;
    if(type==='人物'){
      const w=13+id%4*2,fringe=-14+id%3*3;
      const head=(x/w)**2+((y+3)/23)**2;
      const hair=y<fringe+Math.sin(x*.25+id)*3&&head<1.13;
      const eye=(Math.abs(x)-(5+id%4))**2+(y+4)**2<6;
      const glasses=id%2===0&&Math.abs(Math.hypot(Math.abs(x)-5-id%4,y+4)-5)<1.1;
      const mouth=Math.abs(x)<6&&Math.abs(y-9+(id%3-1)*x*x*.1)<1.4;
      const coat=y>20&&Math.abs(x)<(y-20)*1.6+9;
      mask[i]=hair||head<1&&head>.81||eye||glasses||mouth||coat?1:0;
    }else{
      const t=x+8,w=4+id%5*2;
      const handle=x>=-28&&x<-8&&Math.abs(y)<4+(id%3)&&Math.abs(x+22)>1;
      const blade=t>=0&&t<36&&y>=-w&&y<w-2*w*(t/36)**(id>5?4:1);
      mask[i]=handle||blade||Math.abs(x+9)<2&&Math.abs(y)<9?1:0;
    }
  }
  return mask;
}
const library=['人物','刀具'].flatMap(type=>Array.from({length:10},(_,i)=>({
  type,id:i+1,mask:silhouette(type,i+1)
})));
export const cardMask=card=>library.find(t=>t.id===card.id&&t.type===card.type).mask;

// 模拟相机裁切后的缺失像素。用确定的帧号制造轻微采样扰动，倍速和暂停不会改变判定。
export function observe(mask,frame,occlusion){
  const sample=new Uint8Array(mask.length);
  for(let i=0;i<mask.length;i++){
    if(i%size>=size*occlusion&&(i*37+frame*13)%101>2)sample[i]=mask[i];
  }
  return sample;
}
export function recognize(sample){
  let area=0;
  for(const p of sample)area+=p;
  if(!area)return {score:0,reason:'取景为空'};
  const ranked=library.map(t=>{
    let overlap=0,total=area;
    for(let i=0;i<sample.length;i++){
      total+=t.mask[i];overlap+=t.mask[i]*sample[i];
    }
    return {...t,score:overlap/(total-overlap)};
  }).sort((a,b)=>b.score-a.score);
  const best=ranked[0],face=ranked.find(t=>t.type==='人物');
  // 用人物模板的弱响应模拟「疑似人脸」。只有明确无脸才允许刀具结果进入累计。
  if(best.type==='刀具'&&face.score>=.35)return {...face,reason:'人物待复核'};
  return {...best,gap:best.score-ranked[1].score,reason:best.score<.5?'相似度不足':''};
}

// 项目配置要求同类同编号连续三张不同采集帧达标。拒绝重复帧，低分、身份变化都中断连续性。
export function accumulate(prev,result,frame){
  if(prev&&frame<=prev.frame)return prev;
  const valid=!result.reason&&result.score>=.5;
  const same=prev&&prev.type===result.type&&prev.id===result.id;
  const hits=valid?(same?prev.hits+1:1):0;
  return {...result,frame,hits,confirmed:hits>=3};
}

// 把前视框的接地点归到当前行驶边。先检查几何归属再累计，避免把下一路口的目标封在本段。
export function acceptFront({kind,score,distance,lateral,angle,bottom,remaining}){
  if(score<.45||distance<=0||distance>remaining-.05)return false;
  if(kind==='涵洞')return distance>=.10&&distance<=.60&&Math.abs(lateral)<=.10&&Math.abs(angle)<=.10;
  return bottom>=.35&&distance<=.8&&Math.abs(lateral)<=.18;
}

function beginSide(s){
  s.phase='scan';s.elapsed=0;s.nextSample=0;s.candidate=null;s.sample=null;
}
export function inspect(s,h){
  s.elapsed+=h;
  if(s.phase==='settle'&&s.elapsed>=2||s.phase==='flip'&&s.elapsed>=3){
    beginSide(s);return;
  }
  if(s.phase==='reacquire'){
    if(s.elapsed>=.3){s.phase='drive';s.target=null;s.front=null;s.hits=0}
    return;
  }
  if(s.phase!=='scan'||(s.elapsed<10&&s.elapsed<s.nextSample))return;
  s.nextSample+=.15;
  // 侧视端点相对于车体，反向穿过同一个涵洞时，墙面在相机中的顺序也会反转。
  const reverse=s.route[s.i]!==s.target.a;
  const side=reverse?1-s.side:s.side;
  const mask=cardMask(s.target.cards[side]);
  if(s.elapsed<10){
    s.sample=observe(mask,++s.frame,s.occlusion);
    s.candidate=accumulate(s.candidate,recognize(s.sample),s.frame);
  }
  if(!s.candidate.confirmed&&s.elapsed<10)return;
  const c=s.candidate;
  s.sides.push(c.confirmed?c.type+c.id+'号':'未确认');
  s.elapsed=0;
  if(s.sides.length===1){
    s.side=1-s.side;s.phase='flip';
  }else{
    s.records.set(s.target.id,{number:s.target.number,results:s.sides});
    s.phase='reacquire';
  }
}
