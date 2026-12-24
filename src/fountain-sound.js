// 喷泉水声：全部在本地合成，不加载音频文件，保留离线浏览能力。
// 旧做法只有一段 3 秒白噪声过带通，听感像电视雪花，还能听出 3 秒一次的循环节拍。
// 真实的喷泉声大致由三层叠成：
//   1. 水柱落进池里的低频“哗哗”声 —— 粉红噪声低通，再用慢速起伏模拟水量变化；
//   2. 水花溅开的高频嘶声 —— 粉红噪声高频带通，音量压低，只作空气感；
//   3. 大量随机的小气泡“咕嘟”声 —— 短正弦，音高在几十毫秒内快速上滑。
//      这一层是让人一听就认出“水”的关键，没有它再怎么滤波都只是噪声。

const BUBBLE_RATE=46;       // 每秒气泡数。太少显得稀疏滴水，太多会糊成一片噪声。
const LOOKAHEAD=.14;        // 提前排程的秒数，盖过 setInterval 在主线程繁忙时的抖动。

// 单个气泡参数。大气泡音低、持续久；小气泡音高、一闪即逝（气泡共振频率与半径成反比）。
// 单独导出便于测试参数范围，rand 可注入固定随机源。
export function bubble(rand=Math.random){
  const size=rand();                          // 0 小气泡 → 1 大气泡
  const freq=2300*2**(-size*2.1);             // 约 535–2300 Hz，按倍频程均匀分布更自然
  const duration=.016+size*.05+rand()*.012;   // 16–78 ms
  const rise=1.35+rand()*.9;                  // 结尾音高抬升 1.35–2.25 倍，形成“啵”的上扬
  const amp=(.018+rand()*.03)*(.6+size*.6);   // 大气泡稍响，但整体远低于噪声层，避免像电子音效
  const pan=rand()*1.4-.7;                    // 左右散开，听起来像整池水而不是一个点
  return {freq,duration,rise,amp,pan};
}

// Paul Kellet 粉红噪声近似：能量随频率按 1/f 下降，比白噪声柔和，接近流水。
function pinkBuffer(audio,seconds){
  const buf=audio.createBuffer(1,Math.round(audio.sampleRate*seconds),audio.sampleRate);
  const d=buf.getChannelData(0);
  let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,sum=0;
  for(let i=0;i<d.length;i++){
    const w=Math.random()*2-1;
    b0=.99886*b0+w*.0555179; b1=.99332*b1+w*.0750759; b2=.969*b2+w*.153852;
    b3=.8665*b3+w*.3104856; b4=.55*b4+w*.5329522; b5=-.7616*b5-w*.016898;
    d[i]=b0+b1+b2+b3+b4+b5+b6+w*.5362; b6=w*.115926;
    sum+=d[i]*d[i];
  }
  // 按均方根归一，后面各层增益才有稳定的相对比例。
  const scale=.12/Math.sqrt(sum/d.length||1);
  // 首尾 20ms 交叉淡化，消除循环接缝处的“咔”声。
  const fade=Math.min(d.length>>2,Math.round(audio.sampleRate*.02));
  for(let i=0;i<fade;i++){
    const k=i/fade, j=d.length-fade+i;
    d[i]=d[i]*k+d[j]*(1-k);
  }
  for(let i=0;i<d.length;i++)d[i]*=scale;
  return buf;
}

function loopSource(audio,seconds){
  const s=audio.createBufferSource();
  s.buffer=pinkBuffer(audio,seconds);
  s.loop=true;
  s.loopEnd=seconds-.02; // 跳过已经淡入开头的尾段，循环点刚好无缝
  s.start();
  return s;
}

function filter(audio,type,frequency,Q=.7){
  const f=audio.createBiquadFilter();
  f.type=type;f.frequency.value=frequency;f.Q.value=Q;
  return f;
}

// 用一个正弦振荡器调制某个增益参数，模拟水量的自然起伏。
function wobble(audio,param,rate,depth){
  const lfo=audio.createOscillator(), amt=audio.createGain();
  lfo.frequency.value=rate;amt.gain.value=depth;
  lfo.connect(amt).connect(param);lfo.start();
}

// out：接到环境音总线上，这样静音按钮和页面隐藏会一起生效。
// audible：返回当前是否真的在发声，静音或后台时停止排程气泡，省掉无用的节点创建。
export function fountainSound(audio,out,audible=()=>true){
  const level=audio.createGain();level.gain.value=0;level.connect(out);

  // 两段长度互不成倍数的循环各走一层，避免同一段噪声被两层同时重复。
  const bodySrc=loopSource(audio,4.3), hissSrc=loopSource(audio,6.1);

  // 落水层：去掉 80Hz 以下的闷响，低通 1100Hz 保留“哗哗”的主体。
  const body=audio.createGain();body.gain.value=.9;
  bodySrc.connect(filter(audio,'highpass',80)).connect(filter(audio,'lowpass',1100,.5)).connect(body).connect(level);
  wobble(audio,body.gain,.21,.16);   // 约 5 秒一次的缓慢涌动
  wobble(audio,body.gain,.67,.08);   // 叠一个不成倍数的频率，起伏不机械

  // 水花层：高频嘶声只给一点点，太响就回到“雪花噪声”的老问题。
  const hiss=audio.createGain();hiss.gain.value=.22;
  hissSrc.connect(filter(audio,'bandpass',3600,.6)).connect(filter(audio,'lowpass',7000)).connect(hiss).connect(level);
  wobble(audio,hiss.gain,1.3,.06);

  // 气泡层：先汇总再高通，滤掉偶发低频气泡的“嘟”声。
  const bubbles=audio.createGain();bubbles.gain.value=1;
  bubbles.connect(filter(audio,'highpass',350)).connect(level);

  let target=0, next=0;
  function spawn(t){
    const p=bubble();
    const osc=audio.createOscillator(), env=audio.createGain();
    osc.frequency.setValueAtTime(p.freq,t);
    osc.frequency.exponentialRampToValueAtTime(p.freq*p.rise,t+p.duration);
    env.gain.setValueAtTime(.0001,t);
    env.gain.linearRampToValueAtTime(p.amp,t+.003);          // 3ms 起音，避免爆音又保留清脆感
    env.gain.exponentialRampToValueAtTime(.0001,t+p.duration);
    let node=osc.connect(env);
    if(audio.createStereoPanner){const pan=audio.createStereoPanner();pan.pan.value=p.pan;node=node.connect(pan)}
    node.connect(bubbles);
    osc.start(t);osc.stop(t+p.duration+.02);
  }
  function schedule(){
    // 听不见时不排程；恢复时从当前时刻重新起算，避免一次性补发积压的气泡。
    if(target<=0||!audible()){next=0;return}
    const now=audio.currentTime;
    if(next<now)next=now+.01;
    // 泊松过程：间隔服从指数分布，听起来随机而不成节拍。
    while(next<now+LOOKAHEAD){
      spawn(next);
      next+=-Math.log(1-Math.random())/BUBBLE_RATE;
    }
  }
  setInterval(schedule,50);

  return v=>{
    target=v;
    level.gain.setTargetAtTime(v,audio.currentTime,.16);
  };
}
