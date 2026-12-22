// 环境音在页面加载时本地合成。隐藏页面自动静音，不访问麦克风。
export function soundscape(button) {
  let audio, gain, filter, spray, ticker, enabled=true, index=0;
  function note() {
    if(!enabled || document.hidden)return;
    const tones=[293.66,440,659.25,493.88,440,369.99];
    const t=audio.currentTime, osc=audio.createOscillator(), env=audio.createGain();
    osc.frequency.value=tones[index++%tones.length];
    env.gain.setValueAtTime(.0001,t);
    env.gain.exponentialRampToValueAtTime(.064,t+.22);
    env.gain.exponentialRampToValueAtTime(.0001,t+3.4);
    osc.connect(env).connect(gain);osc.start(t);osc.stop(t+3.5);
  }
  function init(){
    audio=new AudioContext();
    gain=audio.createGain();gain.gain.value=0;gain.connect(audio.destination);
    const buf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate);
    const data=buf.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=Math.random()*.3-.15;
    const noise=audio.createBufferSource();noise.buffer=buf;noise.loop=true;
    filter=audio.createBiquadFilter();filter.type='lowpass';
    noise.connect(filter).connect(gain);
    // 分一条偏高频的水声通道。沿用环境音总音量，静音和页面隐藏时一并淡出。
    const water=audio.createBiquadFilter();water.type='bandpass';water.frequency.value=2450;water.Q.value=.65;
    spray=audio.createGain();spray.gain.value=0;
    noise.connect(water).connect(spray).connect(gain);noise.start();
  }
  function update(){
    const audible=enabled&&!document.hidden&&audio?.state==='running';
    button.setAttribute('aria-pressed',String(enabled));
    button.setAttribute('aria-label',button.title=enabled?'关闭环境音':'打开环境音');
    clearInterval(ticker);
    if(!audio)return;
    filter.frequency.setTargetAtTime(520,audio.currentTime,.25);
    gain.gain.setTargetAtTime(audible?.55:0,audio.currentTime,.1);
    if(audible){note();ticker=setInterval(note,1800)}
  }
  // 自动播放可能挂起，不能等待 resume 后才绑定静音按钮。用户主动静音后，手势不再唤醒音频。
  function unlock(e){
    if(!enabled||document.hidden||audio.state==='running'||button.contains(e?.target))return;
    audio.resume().catch(()=>{ /* 下一次有效手势重试 */ });
  }
  try{init()}catch{button.hidden=true;return ()=>{}}
  audio.onstatechange=update;
  button.onclick=()=>{enabled=!enabled;update();unlock()};
  for(const event of ['pointerdown','keydown','click'])document.addEventListener(event,unlock,true);
  document.addEventListener('visibilitychange',()=>{update();unlock()});
  update();
  // 走近池边时才听见喷泉，进入面板、上车或切到鸟瞰时收声。
  let previous=0;
  return (distance=Infinity)=>{
    const volume=Math.max(0,Math.min(1,(15-distance)/11))**2*.34;
    if(previous===volume||(volume>0&&Math.abs(previous-volume)<.002))return;
    previous=volume;
    spray.gain.setTargetAtTime(volume,audio.currentTime,.16);
  };
}
