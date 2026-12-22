import * as T from 'three';
import {setText,select,choices,control} from './stage.js';
import {frames,smooth,interval,names,measure} from './motion/record.js';
import {mannequin,skeleton} from './motion/rig.js';
import {motionStage} from './motion/studio.js';
import {motionPlot} from './motion/plot.js';

export function capture(ui){
  const {scene,root,$,aside,play,redraw}=ui;
  const stage=motionStage(scene),models=[mannequin(scene),skeleton(scene)];
  let cursor=0,speed=1,probe=4,dirty=true,mode=0,source=smooth,series;
  const pin=document.createElement('div'),point=new T.Vector3();
  pin.className='probe-pin';$('.arena').append(pin);
  aside.innerHTML=`<small>WS63　/　2026.07.18　·　60 Hz</small><h2>人体动捕</h2>
    <div class="motion-modes">${choices('suit',['穿戴模型','骨架透视'])}${choices('sampling',['补间','原帧'])}</div>
    ${control('回放帧',1,frames.length,1,1,'frame')}
    <div class="row"><b>九路传感器</b><button class="trail" aria-pressed="true">末端轨迹</button></div>
    <div class="channels">${choices('joint',names)}</div>
    <div class="row"><strong class="segment"></strong><span class="flexion"></span></div>
    <canvas class="pose-chart" width="600" height="226" aria-label="青线为骨段倾角，紫线为关节屈曲角。点击跳转至对应帧"></canvas>
    <div class="row"><b class="channel"></b><span>点击曲线跳转</span></div>
    <div class="telemetry"><strong class="motion-rate"></strong><p class="motion-tip"></p></div>
    <details><summary>数据来源与角度计算</summary>
    <p>实录中有 316 帧与前一帧完全相同。补间模式按骨段方向和长度填补 100 ms 以内的短间隔，曲线和速度跟随切换。选择原帧可逐帧核对 BVH。</p>
    <p>回放来自 BVH 的 16 个骨点。青线是骨段与竖直向上的夹角，紫线是相邻两段的夹角，手臂或腿伸直时为 0°。黄线保留末端最近 50 帧。</p>
    <p>相邻帧的方向夹角除以帧间隔得到方向变化率。记录不含绕轴扭转，头部、手脚朝向、衣物和绑带按合照与肩线近似。</p></details>
    <details><summary>佩戴实拍与采集链路</summary>
    <img loading="lazy" class="suit-photo" src="./assets/gallery/motion.webp" alt="现场穿戴胸带、四肢绑带和控制盒">
    <p>四肢各由一块 WS63 通过 CD4053 分时读取两颗 BNO085，加上胸部参考共九路。点击肢体，再用近景跟随对应节点。</p></details>`;
  $('.local-controls').innerHTML='<button class="prev">上一帧</button><button class="next">下一帧</button><button class="speed">1×</button>';
  const slider=$('[data-input="frame"]'),trail=$('.trail');
  function seek(index){
    cursor=T.MathUtils.clamp(index,0,frames.length-1);dirty=true;play(false);
  }
  const plot=motionPlot($('.pose-chart'),seek);
  function choose(i){
    probe=i;series=measure(i,source);select(root,'joint',probe);
    setText($('.channel'),!probe?'胸部参考 · 单路':names[i][0]+(i<=4?'臂':'腿')+' · '+(i%2?'近端':'远端')+' IMU');
    dirty=true;redraw();
  }
  function display(index){
    mode=index;select(root,'suit',mode);
    models.forEach((m,i)=>m.root.visible=i===mode);
    setText($('.hud-note'),mode?'16 个实录骨点　·　点击骨段查看':'点击肢体选取传感器　·　拖动旋转');
    dirty=true;redraw();
  }
  function sampling(index){
    source=index?frames:smooth;select(root,'sampling',index);choose(probe);
  }
  sampling(0);display(0);
  root.querySelectorAll('[data-sampling]').forEach(b=>b.onclick=()=>sampling(+b.dataset.sampling));
  $('.prev').onclick=()=>seek(Math.floor(cursor)-1);
  $('.next').onclick=()=>seek(Math.floor(cursor)+1);
  $('.speed').onclick=e=>{speed=speed===1?.25:speed===.25?.5:1;e.target.textContent=speed+'×'};
  slider.oninput=()=>seek(+slider.value-1);
  trail.onclick=()=>{trail.ariaPressed=String(trail.ariaPressed!=='true');dirty=true;redraw()};
  root.querySelectorAll('[data-joint]').forEach(b=>b.onclick=()=>choose(+b.dataset.joint));
  root.querySelectorAll('[data-suit]').forEach(b=>b.onclick=()=>display(+b.dataset.suit));
  return {
    auto:true,reset:()=>seek(0),startLabel:'播放',
    pick(ray){
      // 只拾取可见层，避免透视模式中被隐藏的衣物截住射线。
      let hit=ray.intersectObjects(models[mode].body,true)[0]?.object;
      while(hit&&hit.userData.index==null)hit=hit.parent;
      if(hit?.userData.index>=0)choose(hit.userData.index);
    },
    update(dt){
      if(dt)cursor=(cursor+dt*speed/interval)%frames.length;
      if(!dirty&&!dt)return false;
      dirty=false;
      const f=Math.floor(cursor),{rate,speed:tipSpeed,tilt,flex}=series[f];
      models[mode].pose(source[f],probe);stage(source,f,probe,trail.ariaPressed==='true');
      slider.value=f+1;
      setText($('[data-value="frame"]'),(f+1)+' / '+frames.length);
      setText($('.motion-rate'),f?'方向变化 '+rate.toFixed(1)+' °/s　末端 '+tipSpeed.toFixed(2)+' m/s':'首帧 · 等待下一帧');
      setText($('.motion-tip'),!probe?'以脊柱中段为躯干参考。':'同时对照'+(probe<=4?'上臂与前臂，区分抬臂和屈肘。':'大腿与小腿，区分抬腿和屈膝。'));
      setText($('.segment'),names[probe]+'倾角 '+tilt.toFixed(1)+'°');
      setText($('.flexion'),flex==null?'':(probe<=4?'屈肘 ':'屈膝 ')+flex.toFixed(1)+'°');
      setText($('.scene-tag'),(source===frames?'原帧':'补间')+'　/　'+(f*interval).toFixed(2)+' s');
      setText(pin,names[probe]+'　'+tilt.toFixed(1)+'°');
      plot(series,f);return true;
    },
    overlay(camera){
      point.copy(models[mode].anchors[probe]).project(camera);
      pin.hidden=Math.abs(point.x)>.96||Math.abs(point.y)>.94||Math.abs(point.z)>1;
      // 向外侧引出文字，接近屏幕边缘才折返。近景的投影在原点，固定一边避免浮点噪声造成闪烁。
      const margin=270/$('.arena').clientWidth;
      pin.classList.toggle('left',ui.view!==1&&(point.x>1-margin||point.x<0&&point.x>margin-1));
      pin.style.left=(1+point.x)*50+'%';pin.style.top=(1-point.y)*50+'%';
    },
    shot(view,aspect){
      if(view===1){
        // 镜头跟随选中板座，无需骨点位于世界原点。近景保留腕部或膝部周围的参照。
        const focus=models[mode].anchors[probe].toArray();
        return {focus,distance:(mode?.98:.77)*Math.max(1,.87/aspect),yaw:Math.PI+([1,2,5,6].includes(probe)?.34:-.34),pitch:.16};
      }
      return {focus:[0,.81,0],distance:(view===2?3.9:3.22)*Math.max(1,.67/aspect),yaw:2.81,pitch:.145};
    }
  };
}
