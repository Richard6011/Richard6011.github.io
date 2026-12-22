import * as T from 'three';
import {setText,select,choices,control} from './stage.js';
import {takes,heading,bearing,viewYaw} from './motion/takes.js';
import {interval,names,measure} from './motion/record.js';
import {mannequin,skeleton} from './motion/rig.js';
import {motionStage} from './motion/studio.js';
import {motionPlot} from './motion/plot.js';

export function capture(ui){
  const {scene,root,$,aside,play,redraw}=ui;
  const stage=motionStage(scene),models=[mannequin(scene),skeleton(scene)];
  let cursor=0,speed=1,probe=4,dirty=true,mode=0,source,series,turn;
  let take,index=0,raw=false,cue=-1;
  const pin=document.createElement('div'),point=new T.Vector3();
  pin.className='probe-pin';$('.arena').append(pin);
  aside.innerHTML=`<small class="record-date"></small>
    <div class="row take-head"><h2>人体动捕</h2><button class="sequence" aria-pressed="true">连续播放</button></div>
    <div class="takes">${takes.map((t,i)=>`<button data-take="${i}">${t.title}<span>${t.frames.length} 帧 · ${t.duration} s</span></button>`).join('')}</div>
    <div class="bookmarks"></div>
    <div class="motion-modes">${choices('suit',['穿戴模型','骨架透视'])}${choices('sampling',['补间','原帧'])}</div>
    ${control('回放帧',1,takes[0].frames.length,1,1,'frame')}
    <div class="row"><b>九路传感器</b><button class="trail" aria-pressed="true">末端轨迹</button></div>
    <div class="channels">${choices('joint',names)}</div>
    <div class="row"><strong class="segment"></strong><span class="flexion"></span></div>
    <canvas class="pose-chart" width="600" height="226" aria-label="青线为骨段倾角，紫线为关节屈曲角。点击跳转至对应帧"></canvas>
    <div class="row"><b class="channel"></b><span>点击曲线跳转</span></div>
    <div class="telemetry"><strong class="motion-rate"></strong><p class="motion-tip"></p></div>
    <details><summary>数据来源与角度计算</summary>
    <p class="take-info"></p>
    <p>开场从展臂前开始，连续播放会自动切到下一条实录。点击动作下方的时间点可直接跳转，重置可看当前实录的开头。</p>
    <p>旋转角由左右肩连线相对首帧的水平偏转得到。补间按骨段方向和长度填补 100 ms 以内的短间隔，曲线和速度跟随切换。选择原帧可逐帧核对 BVH。</p>
    <p>回放来自 BVH 的 16 个骨点。青线是骨段与竖直向上的夹角，紫线是相邻两段的夹角，手臂或腿伸直时为 0°。黄色轨迹跟随选中的骨段末端，青色轨迹为对侧同一部位，保留最近 50 帧。</p>
    <p>相邻帧的方向夹角除以帧间隔得到方向变化率。记录不含绕轴扭转，头部、手脚朝向、衣物和绑带按合照与肩线近似。</p></details>
    <details><summary>佩戴实拍与采集链路</summary>
    <img loading="lazy" class="suit-photo" src="./assets/gallery/motion.webp" alt="现场穿戴胸带、四肢绑带和控制盒">
    <p>四肢各由一块 WS63 通过 CD4053 分时读取两颗 BNO085，加上胸部参考共九路。点击肢体，再用近景跟随对应节点。</p></details>`;
  $('.local-controls').innerHTML='<button class="prev">上一帧</button><button class="next">下一帧</button><button class="speed">1×</button>';
  const slider=$('[data-input="frame"]'),trail=$('.trail'),sequence=$('.sequence');
  const caption=document.createElement('div');caption.className='take-caption';
  caption.innerHTML='<b></b><span></span>';$('.arena').append(caption);
  function seek(index){
    cursor=T.MathUtils.clamp(index,0,source.length-1);dirty=true;play(false);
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
    raw=!!index;source=raw?take.frames:take.smooth;
    turn=heading(source);select(root,'sampling',index);choose(probe);
  }
  // 换片时保持倍速、原帧开关和视图，时间轴和测量必须同步切换到新的骨点数组。
  function load(i,opening=false){
    index=i;take=takes[index];cursor=opening?take.start:0;cue=-1;
    slider.max=take.frames.length;
    select(root,'take',i);
    setText($('.record-date'),'WS63　/　'+take.date+'　·　60 Hz');
    setText($('.take-info'),take.title+'共 '+take.frames.length+' 帧，其中 '+take.repeated+' 帧与前一帧骨点相同。');
    $('.bookmarks').innerHTML=take.cues.map(([f,label],j)=>
      `<button data-cue="${j}">${label}<span>${(f*interval).toFixed(1)}s</span></button>`).join('');
    root.querySelectorAll('[data-cue]').forEach(b=>b.onclick=()=>{
      cursor=take.cues[+b.dataset.cue][0];dirty=true;redraw();
    });
    probe=take.probe;sampling(Number(raw));
  }
  load(0,true);display(0);
  sequence.onclick=()=>{sequence.ariaPressed=String(sequence.ariaPressed!=='true')};
  root.querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>load(+b.dataset.take));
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
      if(dt){
        cursor+=dt*speed/interval;
        if(cursor>=source.length){
          const overflow=cursor-source.length;
          // 跨录制直接切镜，不拼接虚构过渡姿势。关闭连播后只循环当前实录。
          if(sequence.ariaPressed==='true')load((index+1)%takes.length);
          cursor=overflow;
        }
      }
      if(!dirty&&!dt)return false;
      dirty=false;
      const f=Math.floor(cursor),{rate,speed:tipSpeed,tilt,flex}=series[f];
      models[mode].pose(source[f],probe);stage(source,f,probe,trail.ariaPressed==='true');
      slider.value=f+1;
      setText($('[data-value="frame"]'),(f+1)+' / '+source.length);
      setText($('.motion-rate'),f?'方向变化 '+rate.toFixed(1)+' °/s　末端 '+tipSpeed.toFixed(2)+' m/s':'首帧 · 等待下一帧');
      setText($('.motion-tip'),!probe?'以脊柱中段为躯干参考。':'同时对照'+(probe<=4?'上臂与前臂，区分抬臂和屈肘。':'大腿与小腿，区分抬腿和屈膝。'));
      setText($('.segment'),names[probe]+'倾角 '+tilt.toFixed(1)+'°');
      setText($('.flexion'),flex==null?'':(probe<=4?'屈肘 ':'屈膝 ')+flex.toFixed(1)+'°');
      setText($('.scene-tag'),(raw?'原帧':'补间')+'　/　'+(f*interval).toFixed(2)+' s');
      const active=take.cues.reduce((n,[start],i)=>start<=f?i:n,0);
      if(cue!==active){
        cue=active;select(root,'cue',cue);
        setText(caption.firstChild,take.title+'　/　'+take.cues[cue][1]);
      }
      const wrist=source[f][6].distanceTo(source[f][9]);
      setText(caption.lastChild,'肩线转角 '+Math.abs(turn[f]).toFixed(0)+'°　双腕间距 '+(100*wrist).toFixed(0)+' cm');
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
        const side=[1,2,5,6].includes(probe)?.34:-.34;
        const yaw=Math.PI+bearing(source[Math.floor(cursor)])+side;
        return {focus,distance:(mode?.98:.77)*Math.max(1,.87/aspect),yaw,pitch:.16};
      }
      // 矮屏幕为底部播放条留出鞋底空间，保持全身可见。
      const compact=$('.arena').clientHeight<365;
      return {focus:[0,compact?.78:.81,0],distance:(view===2?3.9:compact?3.63:3.22)*Math.max(1,.67/aspect),
        yaw:viewYaw(take,cursor),pitch:.145};
    }
  };
}
