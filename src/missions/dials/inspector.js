import fieldPhoto from './competition_template.webp';
import referencePhoto from './reference.webp';
import {control,choices,select,setText} from '../stage.js';
import {calibrated,detectHand,direction,scales,rad,reading} from './scale.js';

export function meterPanel(root,hands,redraw){
  const $=s=>root.querySelector(s);
  root.innerHTML=choices('dial',['模拟调针','现场帧','规则样图'])+`
    <strong class="gauge-result" aria-live="polite"></strong>
    <div class="dial-inputs">${control('温度指针',-30,50,1,26,'temp')}${control('湿度指针',0,100,2,54,'rh')}</div>
    <canvas width="600" height="600" aria-label="表盘实拍 · 黄色线为温度针，青色线为湿度针" hidden></canvas>
    <p class="dial-info"></p>
    <p>电表数显采用 OCR 示例。按设备固定一位小数解析，2351 → 235.1 kWh。</p>`;
  const canvas=$('canvas'),c=canvas.getContext('2d',{willReadFrequently:true});
  const result=$('.gauge-result'),note=$('.dial-info');
  const controls=['temp','rh'].map(id=>$('[data-input="'+id+'"]'));
  let generation=0;
  const state={temperature:26,humidity:54};
  function apply(values){
    [state.temperature,state.humidity]=values;
    const output=values.map((value,i)=>{
      const hand=hands[i];hand.visible=value!=null;
      if(value==null)return '未确认';
      hand.rotation.z=-direction(scales[i],value)*rad;
      return reading(scales[i],-hand.rotation.z/rad)+(i?' %RH':' ℃');
    });
    setText(result,'温度 '+output[0]+'　湿度 '+output[1]);redraw();
  }
  function manual(){
    const values=controls.map(input=>input.valueAsNumber);
    setText($('[data-value="temp"]'),values[0]+' ℃');setText($('[data-value="rh"]'),values[1]+' %');
    setText(note,'长针读外圈 −30 至 50 ℃，短针读下方 0 至 100 %RH。每小格分别为 1 ℃ 和 2 %RH。');
    apply(values);
  }
  function show(index){
    const batch=++generation;
    select(root,'dial',index);canvas.hidden=!index;$('.dial-inputs').hidden=!!index;
    if(!index){manual();return}
    // 图片比滑杆高，切换时只滚动右栏，保持主画面和选项卡同时可见。
    const aside=root.closest('.instruments');
    if(aside)aside.scrollTop+=root.getBoundingClientRect().top-aside.getBoundingClientRect().top-12;
    const photo=new Image(),field=index===1;
    photo.onload=()=>{
      // 快速切换样本时只接受最后一次请求。先取一份原始像素，两根针互不受标注干扰。
      if(batch!==generation||!root.isConnected)return;
      c.drawImage(photo,0,0,600,600);
      const {data}=c.getImageData(0,0,600,600);
      const values=scales.map((base,i)=>{
        const scale=calibrated(base,field),hand=detectHand(data,scale);
        if(!hand)return null;
        const [x,y]=scale.center;
        const a=hand.angle*rad;
        c.strokeStyle=i?'#00ffe5':'#ffca32';c.lineWidth=4;
        c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.stroke();
        c.beginPath();c.moveTo(x,y);c.lineTo(x+scale.radius*Math.cos(a),y+scale.radius*Math.sin(a));c.stroke();
        return hand.value;
      });
      apply(values);
      setText(note,(field?'现场第 86 帧':'规则第 15 页 · 同款表盘')+'。在标定轴心外沿暗线找针，用相邻主刻度插值。黄线读温度，青线读湿度。结果为单帧估计。');
    };
    photo.onerror=()=>{if(batch===generation)setText(note,'图片未加载，请切回模拟调针。')};
    c.clearRect(0,0,600,600);apply([null,null]);setText(note,'正在读取表盘…');
    photo.src=field?fieldPhoto:referencePhoto;
  }
  controls.forEach(input=>input.oninput=manual);
  root.querySelectorAll('[data-dial]').forEach((b,i)=>b.onclick=()=>show(i));
  show(0);
  return state;
}
