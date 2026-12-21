// 环境音在用户主动开启后本地合成。隐藏页面自动静音，不访问麦克风。
export function soundscape(button) {
  let audio, gain, filter, ticker, enabled=false, index=0;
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
    noise.connect(filter).connect(gain);noise.start();
  }
  function update(){
    if(!audio)return;
    filter.frequency.setTargetAtTime(520,audio.currentTime,.25);
    gain.gain.setTargetAtTime(enabled && !document.hidden ? .55 : 0,audio.currentTime,.1);
    clearInterval(ticker);
    if(enabled&&!document.hidden){note();ticker=setInterval(note,1800)}
    button.setAttribute('aria-pressed',String(enabled));
    button.setAttribute('aria-label',button.title=enabled?'关闭环境音':'打开环境音');
  }
  button.onclick=async()=>{if(!audio)init();await audio.resume();enabled=!enabled;update()};
  document.addEventListener('visibilitychange',update);
}

