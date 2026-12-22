import * as T from 'three';
import {pivot,lens} from './ball-chassis.js';
import {setText,choices,select} from './stage.js';

// 标注点用模型局部坐标，随观察角度实时投影。拆解视图复用正在运行的模型，选部件不会重置赛程。
const parts={
  robo:[
    ['导航相机',[0,.125,.075],'前视摄像头采集道路和障碍，RK3588 分割通行区域，计算中心线和转向曲率。'],
    ['侧视云台',[.044,.16,0],'独立相机在涵洞中拍摄两侧纸卡。每次只翻转一次，下一洞从上次的端点开始。'],
    ['上位机',[-.008,.117,-.014],'RK3588 处理前视和侧视图像，通过串口向 STM32 下发底盘速度和播报指令。'],
    ['补光板',[0,.04,.065],'前置灯板在无灯隧道内提供近距离照明。四段隧道分别记录通过次数。'],
    ['读卡板',[0,.012,.055],'底部天线读取巡逻标签。仿真以到达点位代替读卡事件，重复经过不重复记数。'],
    ['差速底盘',[.065,.026,0],'左右驱动轮配合万向轮。直行时按曲率纠偏，路口先停车再原地转向。']
  ],
  aic:[
    ['前视相机',[0,.219,.154],'彩色相机提供灯位、楼牌和车位图像。检测框映射回原图，再做位置关联和跨帧确认。'],
    ['热成像',[.045,.185,.16],'热阵列与彩色相机视角不同，需要把楼层区域映射到热图后再统计温度。'],
    ['激光雷达',[0,.244,.067],'雷达与底盘里程用于定位。这里按保存的 A、B 航点行驶。'],
    ['计算板',[.02,.17,-.059],'上位机按航点分配识别任务。识别和导航共用任务进度，红灯或未确认时保持停车。'],
    ['控制板',[-.063,.166,.049],'底盘控制侧接收平移和旋转指令，分配到四个轮组。'],
    ['麦克纳姆轮',[.152,.053,.105],'交错斜滚子允许横向平移。停车区扫描时保持镜头朝向车辆，沿车位方向滑行。']
  ],
  ball:[
    ['俯视相机',[0,lens,0],'横梁上的相机俯拍钢球。将候选球心投影到标尺轴线，再用 A、零点、B 分段标定。'],
    ['滚球轨道',[0,pivot,0],'白色凹槽全长 25 cm，原点位于中部，刻度间距 1 mm。'],
    ['舵机连杆',[-.119,.136,0],'舵机抬升轨道一端。实际梁角跟随限幅后的指令，角度和响应时间共同影响超调。'],
    ['视觉主板',[-.097,.125,-.056],'香橙派估计球心与速度，向平衡板发送状态，同时向接收端传送画面。'],
    ['控制板',[-.097,.125,.056],'平衡板负责稳球，底盘独立循迹。网页以位置和速度反馈近似控制回路。'],
    ['显示屏',[.021,.073,.115],'侧面屏幕展示调试状态。右侧曲线可对比目标切换前后的实际响应。'],
    ['下层底盘',[.064,.063,0],'下层放置电源、循迹电路和驱动机构。两块黑色底板由铜柱隔开，支柱间距和遮挡处布局按视频估算。'],
    ['循迹阵列',[.164,.015,0],'车头前伸的低位阵列对准黑线。仿真按赛道中心线推进，未采集真实探头电平。']
  ]
};

export function hardware(ui,id,model){
  const {aside,$,redraw}=ui;
  const specs=parts[id];
  const section=document.createElement('section');
  section.className='parts';
  const upper=model.userData.upper;
  section.innerHTML='<b>部件定位 · 结构示意</b>'+(upper?choices('split',['合拢车架','分层查看']):'')+choices('module',specs.map(p=>p[0]))+'<p></p>';
  aside.querySelector('h2').after(section);
  const pin=document.createElement('div');
  pin.className='part-pin';$('.arena').append(pin);
  let index=0;
  function choose(i){
    index=i;select(section,'module',i);
    setText(section.querySelector('p'),specs[i][2]);setText(pin,specs[i][0]);redraw();
  }
  // 仅在部件视角抬升上板，离开后恢复相机和钢球所在的物理坐标。
  function split(open){
    if(!upper)return;
    upper.position.y=open?.092:0;
    select(section,'split',Number(open));redraw();
  }
  section.querySelectorAll('[data-split]').forEach((b,i)=>b.onclick=()=>split(!!i));
  section.querySelectorAll('[data-module]').forEach((b,i)=>b.onclick=()=>choose(i));
  choose(0);pin.hidden=section.hidden=true;
  const point=new T.Vector3();
  return {
    change(view){
      const show=view===3;section.hidden=pin.hidden=!show;
      if(show)aside.scrollTop=0;else split(false);
    },
    shot(aspect){
      // 把模型暂移至赛台上方，车身原始位置由各项目下一帧恢复，避免近景被楼房和洞顶遮挡。
      model.visible=true;
      model.position.set(0,8,0);model.rotation.y=0;
      const lift=upper?.position.y||0;
      const [height,distance,yaw]=id==='robo'?[.087,.415,.65]:id==='ball'?[.18+lift/2,.81+lift*1.48,.68]:[.13,.80,.67];
      const anchor=specs[index][1];
      return {focus:[anchor[0]*.27,8+height*.92+anchor[1]*.08,anchor[2]*.27],
        distance:distance*Math.max(1,1.16/aspect),yaw:upper&&index===6?2.79:anchor[2]<0?2.47:anchor[0]<0?-.82:yaw,pitch:upper?(index===6?.18:.28):.45};
    },
    overlay(camera){
      point.fromArray(specs[index][1]);
      if(upper&&index<6)point.y+=upper.position.y;
      if(id==='robo'&&index===1)point.applyAxisAngle(new T.Vector3(0,1,0),model.userData.head.rotation.y);
      model.localToWorld(point).project(camera);
      pin.style.left=(1+point.x)*50+'%';pin.style.top=(1-point.y)*50+'%';
    }
  };
}
