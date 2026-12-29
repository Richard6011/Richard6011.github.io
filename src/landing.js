import { awards } from './data.js';
import { icon } from './icons.js';
import { classifyLight } from './logic.js';

// 滚动叙事主页的数据与交互模块。复用 data.js 中的真实奖项与 logic.js 里的灯色判定，避免两套口径漂移。
const figMeta = [
  ['图 001 / 工程全链路', '— VISION → HOST → CONTROL'],
  ['图 002 / 信号灯判据', '— HSV / 2-FRAME CONFIRM'],
  ['图 003 / 滚球闭环响应', '— CASCADE PID · DELAY COMP'],
  ['图 004 / 九路骨架重建', '— WS63 / QUATERNION FILTER']
];

export const showcaseProjects = [
  {
    id: 'aic', short: '智慧社区', index: '01 / 05', ink: '#ffda86', award: '全国总决赛一等奖 · 省赛一等奖',
    title: 'AIC 智慧社区机器人',
    role: '分工：模型训练与全部视觉后处理（队友负责导航建图）',
    desc: '赛题一共 20 个航点，要识别信号灯、楼宇火点、双针表盘、热区和停车区。我把检测结果后面的几何归属、抗反光和多帧投票全写了一遍。',
    bullets: [
      '训练 YOLO11n（640 输入）并转到板端 RKNN 推理，配合 OCR 读楼名和车牌',
      '设了取景中心 3.5% 的缓冲区，防止两栋楼同框时把隔壁楼火点算错归属',
      '停车区按 20 Hz 采样，最近 10 帧置信投票（60% 首判 / 75% 改判）过滤误检'
    ],
    tags: ['YOLO11n', 'RKNN', 'OpenCV', 'OCR', 'HSV 连通域', '多帧状态机'],
    img: './assets/gallery/aic.webp'
  },
  {
    id: 'robo', short: '侦查机器人', index: '02 / 05', ink: '#9fbfff', award: '全国二等奖 · RoboCup 中国赛',
    title: 'RoboCup 公共安全侦查机器人',
    role: '分工：上位机视觉、路径绕行与串口协同控制',
    desc: '3.2 × 4.4 米的场地，RK3588 负责前视道路分割、纯追踪循迹和障碍绕行，进短涵洞后再翻云台拍两侧图卡。',
    bullets: [
      'RK3588 做道路分割并投影到俯视平面找中心线，纯追踪算转向曲率发给 STM32',
      '前视障碍按框底投影结合剩余里程过滤，连续 3 帧确认后倒回路口封边重算路线',
      '涵洞停车 2 秒拍第一面，云台翻 180° 等 3 秒拍第二面，连续 3 帧同类同号且相似度 ≥ 0.5 确认'
    ],
    tags: ['RK3588', '道路分割', '纯追踪', 'STM32', '串口协同', '云台控制'],
    img: './assets/robo.webp'
  },
  {
    id: 'ball', short: '平衡滚球', index: '03 / 05', ink: '#ff9b71', award: '江苏省一等奖 · TI 杯电赛 H 题',
    title: '车载平衡滚球运动控制系统',
    role: '分工：视觉测速、分段标定、延迟补偿与平衡控制',
    desc: '小车一边循迹，一边让轨道上的钢球稳在指定刻度。香橙派测球心和速度，平衡板跑串级 PID，底盘板单独走黑线。',
    bullets: [
      '裁出白色管道区域，YOLO 找候选框后再寻圆心，滤掉偏离轴线的金属高光点',
      '按 A 端、现场零位、B 端分左右两段标定，把像素位置换算到 −12.5 ~ +12.5 cm',
      '五帧测速加 α-β 跟踪补偿最多 80 ms 延迟，再交给串级 PID 调摆杆'
    ],
    tags: ['香橙派', 'YOLO', '分段标定', 'α-β 跟踪', '串级 PID', 'STM32'],
    img: './assets/ball.webp'
  },
  {
    id: 'ws63', short: '人体动捕', index: '04 / 05', ink: '#a5b4fc', award: '全国三等奖 · 东部赛区一等奖',
    title: '海思 WS63 九路无线人体动捕',
    role: '分工：多节点采样、四元数滤波与骨架重建',
    desc: '五块 WS63 挂九颗 BNO085 采集全身姿态，网关收齐后校准方向再进 SlimeVR。',
    bullets: [
      '每个肢体 WS63 节点经 CD4053 模拟开关分时读两颗 BNO085，省掉一半节点数量',
      '网关汇总九路姿态，工作台负责方向校准和连接状态监控，再对接 SlimeVR',
      '处理了四元数 ±q 符号跳变导致的骨架翻转，导出了 868 帧转身和 498 帧抬膝实录'
    ],
    tags: ['海思 WS63', 'BNO085', 'CD4053', '四元数滤波', 'SlimeVR', '无线网关'],
    img: './assets/ws63.webp'
  },
  {
    id: 'site', short: '云海列车', index: '05 / 05', ink: '#7dd3fc', award: '当前站点',
    title: 'Levi · 云海列车（本站）',
    role: '独立设计与实现 · 纯前端离线可运行',
    desc: '光在简历里写几行项目名太干了，干脆用 Three.js 搭了套带环线列车和四个赛场的网页，点开就能自己拖滑块试。',
    bullets: [
      '实时 Three.js 列车、三时段天空，外加可步行、乘车和航拍的 116 米三维广场',
      '四个赛场按赛题尺寸和判据重写，解压后双击离线文件也能正常打开',
      '没有后端，也没有埋点脚本，纯静态文件就能跑'
    ],
    tags: ['Three.js', 'WebGL 2', 'JavaScript', 'Web Audio', 'Canvas 2D'],
    img: null
  }
];

const featuredPhotos = [
  ['bay', '01', '揽月湾 · 日落'],
  ['aic', '02', '唐山 · AIC 总决赛'],
  ['bridge', '03', '蓝色弧线'],
  ['pier', '04', '揽月湾 · 入夜'],
  ['maple', '05', '层林'],
  ['cat', '06', '靠近一点'],
  ['clouds', '07', '鱼鳞云']
];

const medalStyle = prize => prize.includes('一等') ? ['medal-gold', 'I'] : prize.includes('二等') ? ['medal-silver', 'II'] : ['medal-bronze', 'III'];

function template() {
  return `
  <section id="overture" aria-label="工程序章">
    <div class="l-container">
      <div class="overture-grid">
        <div class="story-col">
          <article class="chapter active" data-chapter="0">
            <div class="l-eyebrow"><b></b>01 / ABOUT</div>
            <h2>模型跑通，<br><span>只是开始。</span></h2>
            <p>在电脑上测得好好的权重，上车之后总能遇到点意外：场地反光、目标遮挡、帧率波动，或者图传晚到几十毫秒。</p>
            <p>所以我干得最多的其实是后半段的事。把视觉后处理、标定、上位机通信和底盘控制接顺，让东西真能在赛场上稳稳跑完。</p>
            <div class="chapter-links">
              <a href="#stack">直接看技术栈 ↓</a>
              <button type="button" data-jump-chapter="1">试一下信号灯判据 ↓</button>
            </div>
          </article>

          <article class="chapter" data-chapter="1">
            <div class="l-eyebrow"><b></b>02 / AIC 智慧社区 · 国一</div>
            <h2>亮着的，<br><span>不一定是绿灯。</span></h2>
            <p>比赛场地顶灯照在灯板上，白色反光的亮度跟绿灯差不多。只按亮度判，小车会直接把反光当绿灯冲过去。</p>
            <p>后来改成先用 YOLO11n 框出灯板，再去 HSV 里看绿色连通域占了多少，顺便等连续两帧结果一致才放行。</p>
            <div class="chapter-widget">
              <div class="cw-head"><span>本地演示 · 信号灯判据</span><b>HSV + 2-FRAME</b></div>
              <div class="cw-btns" id="light-presets">
                <button type="button" class="cw-btn" data-light="green" aria-pressed="true">正常绿灯</button>
                <button type="button" class="cw-btn" data-light="glare" aria-pressed="false">白色反光</button>
                <button type="button" class="cw-btn" data-light="red" aria-pressed="false">红灯</button>
              </div>
              <div class="cw-slider">
                <label><span>最大绿色连通域占比</span><output id="green-out">12%</output></label>
                <input id="green-range" type="range" min="0" max="20" value="12" aria-label="最大绿色连通域占比">
              </div>
            </div>
            <div class="chapter-links">
              <button type="button" data-jump-project="0">看 AIC 智慧社区项目 ↗</button>
              <button type="button" data-jump-chapter="2">下一节：平衡滚球 ↓</button>
            </div>
          </article>

          <article class="chapter" data-chapter="2">
            <div class="l-eyebrow"><b></b>03 / TI 杯电赛 H 题 · 省一</div>
            <h2>让钢球停在<br><span>零点上。</span></h2>
            <p>香橙派在上方俯拍找球心，按两端点和零位分段标定成厘米。问题在于图传和舵机都有延迟，按旧画面去调摆杆，球只会越晃越大。</p>
            <p>加了五帧测速和 α-β 跟踪，把延迟往前补了最多 80 ms，再进串级 PID，球才算稳下来。</p>
            <div class="chapter-widget">
              <div class="cw-head"><span>本地演示 · 延迟补偿</span><b>CASCADE PID</b></div>
              <div class="cw-slider" style="margin-top:0">
                <label><span>延迟前馈补偿</span><output id="delay-out">0 ms</output></label>
                <input id="delay-range" type="range" min="0" max="80" step="5" value="0" aria-label="延迟前馈补偿">
              </div>
              <div class="cw-btns" style="margin-top:10px">
                <button type="button" class="cw-btn" id="preset-delay-0" aria-pressed="true">不补偿 (0 ms)</button>
                <button type="button" class="cw-btn" id="preset-delay-80" aria-pressed="false">补 80 ms</button>
              </div>
              <div class="cw-metrics">
                <div class="cw-metric"><small>预计超调量</small><strong id="ball-over">42.0 %</strong></div>
                <div class="cw-metric"><small>回到零点耗时</small><strong id="ball-time">4.80 s</strong></div>
              </div>
            </div>
            <div class="chapter-links">
              <button type="button" data-jump-project="2">看平衡滚球项目 ↗</button>
              <button type="button" data-jump-chapter="3">下一节：九路动捕 ↓</button>
            </div>
          </article>

          <article class="chapter" data-chapter="3">
            <div class="l-eyebrow"><b></b>04 / 海思 WS63 · 国三</div>
            <h2>九路 IMU，<br><span>拼出一个骨架。</span></h2>
            <p>四肢各绑一块 WS63，靠 CD4053 分时读两颗 BNO085，加上胸口一块参考节点，一共九路姿态发给 SlimeVR。</p>
            <p>四元数里的 <code>q</code> 和 <code>-q</code> 代表同一个姿态，但符号突然翻一下，画面里的人就会原地抽风。先对齐相邻帧的符号，再滤掉跳变点，就正常了。</p>
            <div class="chapter-widget">
              <div class="cw-head"><span>本地演示 · 四元数符号连续</span><b>WS63 / BNO085</b></div>
              <div class="cw-btns" id="quat-toggle">
                <button type="button" class="cw-btn" data-quat="raw" aria-pressed="false">原始数据（有翻转）</button>
                <button type="button" class="cw-btn" data-quat="fixed" aria-pressed="true">开启符号对齐</button>
              </div>
            </div>
            <div class="chapter-links">
              <button type="button" data-jump-project="3">看 WS63 动捕项目 ↗</button>
              <a href="#stack">看完整技术栈 ↓</a>
            </div>
          </article>
        </div>

        <aside class="stage-col" aria-label="章节互动图示">
          <div class="diagram-frame">
            <div class="diagram-top">
              <span class="fig-id" id="fig-id">${figMeta[0][0]}</span>
              <span class="fig-tag" id="fig-tag">${figMeta[0][1]}</span>
            </div>
            <div class="diagram-panels">
              <div class="d-panel active" data-diagram="0">
                <svg class="pipe-svg" viewBox="0 0 520 360" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="pipe-g1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#ffda86" stop-opacity=".28"/>
                      <stop offset="100%" stop-color="#9fbfff" stop-opacity=".1"/>
                    </linearGradient>
                  </defs>
                  <path class="flow-line" d="M260 88 V130 M260 198 V240 M155 280 H365" stroke="#ffda86" stroke-width="2.2"/>
                  <rect x="70" y="22" width="380" height="66" rx="14" fill="url(#pipe-g1)" stroke="#ffda86" stroke-opacity=".55"/>
                  <text x="94" y="50" fill="#ffda86" font-size="11" font-family="Consolas">01 / PERCEPTION</text>
                  <text x="94" y="72" fill="#fffaf0" font-size="16" font-weight="700">YOLO11n · 道路分割 · OpenCV · OCR</text>
                  <rect x="70" y="132" width="380" height="66" rx="14" fill="rgba(16,38,62,.88)" stroke="#9fbfff" stroke-opacity=".55"/>
                  <text x="94" y="160" fill="#9fbfff" font-size="11" font-family="Consolas">02 / HOST &amp; POST-PROCESS</text>
                  <text x="94" y="182" fill="#fffaf0" font-size="16" font-weight="700">RK3588 (RKNN) · 香橙派上位机 · 状态机</text>
                  <rect x="44" y="242" width="198" height="78" rx="14" fill="rgba(16,38,62,.88)" stroke="#ff8a65" stroke-opacity=".55"/>
                  <text x="64" y="270" fill="#ff8a65" font-size="11" font-family="Consolas">03 / MCU CONTROL</text>
                  <text x="64" y="294" fill="#fffaf0" font-size="14.5" font-weight="700">STM32 · 串级 PID · 纯追踪</text>
                  <rect x="278" y="242" width="198" height="78" rx="14" fill="rgba(16,38,62,.88)" stroke="#a5b4fc" stroke-opacity=".55"/>
                  <text x="298" y="270" fill="#a5b4fc" font-size="11" font-family="Consolas">04 / SENSING &amp; 3D</text>
                  <text x="298" y="294" fill="#fffaf0" font-size="14.5" font-weight="700">WS63 · BNO085 · Three.js</text>
                </svg>
                <p class="diagram-note">往下滚，有三个赛场上调过的小东西可以直接试。</p>
              </div>
              <div class="d-panel" data-diagram="1">
                <div class="light-rig" aria-label="信号灯模拟板">
                  <div class="lamp" id="lamp-r" style="--c:#ff6b6b"></div>
                  <div class="lamp" id="lamp-y" style="--c:#ffd166"></div>
                  <div class="lamp on" id="lamp-g" style="--c:#5eead4"></div>
                </div>
                <div class="light-verdict">
                  <strong id="light-title"></strong>
                  <span id="light-desc"></span>
                </div>
              </div>
              <div class="d-panel" data-diagram="2">
                <div class="plot-box">
                  <svg viewBox="0 0 480 240" fill="none" aria-hidden="true">
                    <line x1="36" y1="120" x2="460" y2="120" stroke="rgba(255,218,134,.45)" stroke-dasharray="6 6"/>
                    <line x1="36" y1="24" x2="36" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <line x1="36" y1="216" x2="460" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <text x="410" y="112" fill="#ffda86" font-size="11" font-family="Consolas">零点 0 cm</text>
                    <path id="ball-curve" d="" stroke="#9fbfff" stroke-width="3" stroke-linecap="round"/>
                  </svg>
                  <div class="plot-cap"><span>钢球位置响应 x(t)</span><span id="ball-caption"></span></div>
                </div>
              </div>
              <div class="d-panel" data-diagram="3">
                <div class="plot-box">
                  <svg viewBox="0 0 480 240" fill="none" aria-hidden="true">
                    <line x1="36" y1="120" x2="460" y2="120" stroke="rgba(255,255,255,.18)" stroke-dasharray="4 6"/>
                    <line x1="36" y1="24" x2="36" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <line x1="36" y1="216" x2="460" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <path id="quat-curve" d="" stroke="#ffda86" stroke-width="3" stroke-linecap="round"/>
                  </svg>
                  <div class="plot-cap"><span>BNO085 四元数分量 q_w</span><span id="quat-caption"></span></div>
                </div>
              </div>
            </div>
            <div class="diagram-dots" id="diagram-dots" aria-label="切换图示">
              ${figMeta.map((_, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" data-jump-chapter="${i}" aria-label="图 00${i + 1}"></button>`).join('')}
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <section id="stack" aria-label="技术栈矩阵">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>02 / TECH STACK</div>
          <h2>手头常用的<br><em>技术栈。</em></h2>
        </div>
        <p>不写“精通 85%”那种百分比。下面列出来的，基本都在实际项目里踩过坑。</p>
      </div>
      <div class="stack-grid">
        <article class="stack-card">
          <div class="sc-top"><h3>计算机视觉与后处理</h3><span>VISION</span></div>
          <p class="sc-wit">训练模型之外，更多时间花在写后处理，处理反光、遮挡、读表和跨帧确认。</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="0">YOLO11n</button>
            <button type="button" class="tag-chip" data-jump-project="1">道路语义分割</button>
            <button type="button" class="tag-chip" data-jump-project="0">OpenCV / HSV</button>
            <button type="button" class="tag-chip" data-jump-project="0">OCR</button>
            <button type="button" class="tag-chip" data-jump-project="0">多帧置信投票</button>
            <button type="button" class="tag-chip" data-jump-project="0">空间归属匹配</button>
          </div>
        </article>
        <article class="stack-card">
          <div class="sc-top"><h3>上位机与板端部署</h3><span>HOST</span></div>
          <p class="sc-wit">负责把模型和视觉流水线搬到 RK3588、香橙派这类上位机上，顺手管好帧率、延迟和串口。</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="1">RK3588</button>
            <button type="button" class="tag-chip" data-jump-project="0">RKNN 量化部署</button>
            <button type="button" class="tag-chip" data-jump-project="2">香橙派</button>
            <button type="button" class="tag-chip" data-jump-project="2">α-β 跟踪</button>
            <button type="button" class="tag-chip" data-jump-project="2">延迟前馈补偿</button>
            <button type="button" class="tag-chip" data-jump-project="1">串口通信协议</button>
          </div>
        </article>
        <article class="stack-card">
          <div class="sc-top"><h3>嵌入式与控制</h3><span>EMBEDDED</span></div>
          <p class="sc-wit">写底盘通信、多路传感器采样，还有把 PID 和纯追踪调到不乱抖。</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="1">STM32</button>
            <button type="button" class="tag-chip" data-jump-project="3">海思 WS63</button>
            <button type="button" class="tag-chip" data-jump-project="3">BNO085 · CD4053</button>
            <button type="button" class="tag-chip" data-jump-project="2">串级 PID</button>
            <button type="button" class="tag-chip" data-jump-project="1">纯追踪控制</button>
            <button type="button" class="tag-chip" data-jump-project="3">四元数防翻转</button>
          </div>
        </article>
        <article class="stack-card">
          <div class="sc-top"><h3>语言、工具和前端</h3><span>TOOLS &amp; WEB</span></div>
          <p class="sc-wit">平时写代码用的工具，加上给这个主页手写的 Three.js 场景。写网页顺便当复习数学了。</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="4">Three.js / WebGL</button>
            <button type="button" class="tag-chip" data-jump-project="4">JavaScript</button>
            <button type="button" class="tag-chip" data-jump-project="0">Python</button>
            <button type="button" class="tag-chip" data-jump-project="1">C / C++</button>
            <button type="button" class="tag-chip" data-jump-project="1">Linux / Git</button>
            <button type="button" class="tag-chip" data-jump-project="3">SlimeVR</button>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="projects" aria-label="精选项目">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>03 / PROJECTS</div>
          <h2>做过的几个<span>项目。</span></h2>
        </div>
        <p>往下滚可以依次翻看，也可以直接点底下切换。团队项目都标了各自的分工。</p>
      </div>
    </div>
    <div class="museum-track" id="museum-track">
      <div class="museum-sticky">
        <div class="l-container">
          <div class="museum-bar"><i id="museum-fill"></i></div>
          <div class="stage-card">
            <div class="stage-info">
              <div class="proj-meta">
                <span id="p-index"></span>
                <span class="proj-badge" id="p-award"></span>
              </div>
              <h3 id="p-title"></h3>
              <div class="proj-role" id="p-role"></div>
              <p class="proj-desc" id="p-desc"></p>
              <ul class="proj-bullets" id="p-bullets"></ul>
              <div class="tag-wrap" id="p-tags"></div>
              <div class="stage-actions">
                <button type="button" class="l-btn-primary" id="p-play">${icon('cube')}<span>进入 3D 体验</span></button>
                <button type="button" class="l-btn-secondary" id="p-detail">查看技术档案 ↗</button>
              </div>
            </div>
            <div class="stage-visual" id="p-visual"></div>
          </div>
          <div class="project-dock" id="project-dock" aria-label="作品索引">
            ${showcaseProjects.map((p, i) => `<button type="button" data-dock="${i}" aria-pressed="${i === 0}"><i>0${i + 1}</i>${p.short}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="awards-sec" aria-label="比赛记录">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>04 / AWARDS</div>
          <h2>比赛<span>记录。</span></h2>
        </div>
        <p>2026 年打下来的几场竞赛，顺手归了个档。</p>
      </div>
      <div class="award-list">
        ${awards.map(([year, event, track, prize, sub]) => {
          const [cls, roman] = medalStyle(prize);
          return `<div class="award-row">
            <span class="award-year">${year}</span>
            <span class="award-medal ${cls}">${roman}</span>
            <div><b>${event}</b><p>${track}</p></div>
            <div class="award-prize">${prize}${sub ? '<br>' + sub : ''}</div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </section>

  <section id="gallery-sec" aria-label="摄影作品">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>05 / PHOTOS</div>
          <h2>随便拍的<em>几张。</em></h2>
        </div>
        <p>不调车的时候也会出门逛逛，挑了几张顺眼的放在这里，点开可以直接进摄影馆看大图。</p>
      </div>
      <div class="gallery-rail">
        ${featuredPhotos.map(([id, no, title]) => `
          <button type="button" class="photo-card" data-open-photo="${id}">
            <img src="./assets/gallery/${id}.webp" alt="${title}" loading="lazy">
            <figcaption><b>${title}</b><span>${no} / 07</span></figcaption>
          </button>`).join('')}
      </div>
      <div class="gallery-more">
        <button type="button" class="l-btn-secondary" data-open-gallery>${icon('aperture')} 打开完整摄影馆（18 张） ↗</button>
      </div>
    </div>
  </section>

  <footer id="contact">
    <div class="l-container">
      <div class="foot-hero">
        <div>
          <div class="l-eyebrow"><b></b>CONTACT</div>
          <h2>有事可以<br><span>找我聊聊。</span></h2>
          <span class="foot-sig">Levi</span>
        </div>
        <div class="foot-side">
          <p>聊视觉、嵌入式、比赛项目，或者随便交流点别的都行。</p>
          <div class="foot-links">
            <a class="l-btn-primary" href="https://github.com/Richard6011" target="_blank" rel="noopener noreferrer">GitHub (@Richard6011) ↗</a>
            <button type="button" class="l-btn-secondary" id="foot-enter">${icon('gamepad')} 进入星轨广场</button>
            <a class="l-btn-secondary" href="#hero">回到顶部 ↑</a>
          </div>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© 2026 Levi · 云海列车</span>
        <span class="foot-nav">
          <a href="#overture">序章</a>
          <a href="#stack">技术栈</a>
          <a href="#projects">作品</a>
          <a href="#awards-sec">荣誉</a>
          <button type="button" data-open-gallery>摄影馆</button>
          <button type="button" data-open-about>关于我</button>
        </span>
      </div>
    </div>
  </footer>`;
}

export function initLanding({ root, header, progress, enter, project, openPanel, onHeroChange }) {
  root.innerHTML = template();
  const $ = s => root.querySelector(s);
  const chapters = [...root.querySelectorAll('.chapter')];
  const diagrams = [...root.querySelectorAll('.d-panel')];
  const dDots = [...root.querySelectorAll('#diagram-dots button')];
  const track = $('#museum-track');
  const navLinks = [...document.querySelectorAll('header nav a[href^="#"]')];
  const secIds = ['overture', 'stack', 'projects', 'awards-sec', 'gallery-sec'];

  // 序章分镜切换：按离视口中线最近的章节高亮
  let chapterIndex=-1;
  function setChapter(i) {
    if(i===chapterIndex)return;
    chapterIndex=i;
    chapters.forEach((el, k) => el.classList.toggle('active', k === i));
    diagrams.forEach((el, k) => el.classList.toggle('active', k === i));
    dDots.forEach((el, k) => el.classList.toggle('active', k === i));
    $('#fig-id').textContent = figMeta[i][0];
    $('#fig-tag').textContent = figMeta[i][1];
  }
  root.querySelectorAll('[data-jump-chapter]').forEach(btn => {
    btn.onclick = () => chapters[Number(btn.dataset.jumpChapter)]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // 序章互动 A：直接复用 logic.js 的 classifyLight，确保演示与真实赛场规则一致
  let lightMode = 'green';
  const greenRange = $('#green-range'), greenOut = $('#green-out');
  function updateLight() {
    const gArea = Number(greenRange.value);
    greenOut.textContent = gArea + '%';
    const values = lightMode === 'red' ? [87, 20, 12] : [16, 22, 86];
    const { label, reason } = classifyLight(values, gArea);
    $('#lamp-r').classList.toggle('on', lightMode === 'red');
    $('#lamp-y').classList.remove('on');
    const lg = $('#lamp-g');
    lg.classList.toggle('on', lightMode !== 'red');
    lg.style.setProperty('--c', (lightMode === 'glare' || gArea < 2) ? '#eff7ff' : '#5eead4');
    $('#light-title').textContent = label === '绿灯' ? '✓ 绿灯 · 连续 2 帧确认放行' : label === '红灯' ? '■ 红灯确认 · 保持停车' : '✕ 拒绝误判 · 判定为白色反光';
    $('#light-desc').textContent = reason;
  }
  root.querySelectorAll('#light-presets button').forEach(b => {
    b.onclick = () => {
      lightMode = b.dataset.light;
      root.querySelectorAll('#light-presets button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      greenRange.value = lightMode === 'green' ? 12 : lightMode === 'glare' ? 1 : 0;
      updateLight();
    };
  });
  greenRange.oninput = () => {
    if (lightMode === 'red') {
      lightMode = 'green';
      root.querySelectorAll('#light-presets button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.light === 'green')));
    }
    updateLight();
  };
  updateLight();

  // 序章互动 B：滚球延迟补偿阶跃曲线示意
  const delayRange = $('#delay-range'), delayOut = $('#delay-out');
  function updateBall() {
    const ms = Number(delayRange.value);
    delayOut.textContent = ms + ' ms';
    $('#preset-delay-0').setAttribute('aria-pressed', String(ms === 0));
    $('#preset-delay-80').setAttribute('aria-pressed', String(ms === 80));
    const damp = .32 + (ms / 80) * .72;
    const freq = 2.2 - (ms / 80) * .55;
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const t = i / 120 * 6, x = 36 + i / 120 * 424;
      const y = 120 - Math.exp(-damp * t) * Math.cos(freq * t * 2.1) * 84;
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    $('#ball-curve').setAttribute('d', d);
    $('#ball-over').textContent = Math.max(4, Math.round((42 - (ms / 80) * 34) * 10) / 10).toFixed(1) + ' %';
    $('#ball-time').textContent = (4.8 - (ms / 80) * 2.65).toFixed(2) + ' s';
    $('#ball-caption').textContent = ms >= 60 ? '延迟补偿充分 · 快速贴零' : '延迟补偿偏低 · 仍有振荡';
  }
  delayRange.oninput = updateBall;
  $('#preset-delay-0').onclick = () => { delayRange.value = 0; updateBall(); };
  $('#preset-delay-80').onclick = () => { delayRange.value = 80; updateBall(); };
  updateBall();

  // 序章互动 C：WS63 四元数符号连续对比
  function updateQuat(mode) {
    let d = '';
    for (let i = 0; i <= 100; i++) {
      const x = 36 + i / 100 * 424;
      let v = .68 * Math.sin(i / 100 * Math.PI * 2.4 + .4);
      if (mode === 'raw' && ((i >= 28 && i <= 42) || (i >= 66 && i <= 78))) v = -v;
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (120 - v * 78).toFixed(1);
    }
    $('#quat-curve').setAttribute('d', d);
    $('#quat-curve').setAttribute('stroke', mode === 'raw' ? '#ff8a65' : '#ffda86');
    $('#quat-caption').textContent = mode === 'raw' ? '原始输出 · 出现 ±q 符号跳变，骨架翻转' : '符号连续已开启 · 波形平滑';
  }
  root.querySelectorAll('#quat-toggle button').forEach(b => {
    b.onclick = () => {
      root.querySelectorAll('#quat-toggle button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      updateQuat(b.dataset.quat);
    };
  });
  updateQuat('fixed');

  // 作品展台渲染与滚轮步进
  const dockButtons = [...root.querySelectorAll('#project-dock button')];
  let activeProj = -1;
  function renderProject(i) {
    if (i === activeProj) return;
    activeProj = i;
    const p = showcaseProjects[i];
    root.style.setProperty('--proj-ink', p.ink);
    $('#museum-fill').style.width = ((i + 1) / showcaseProjects.length * 100) + '%';
    $('#p-index').textContent = p.index;
    $('#p-award').textContent = p.award;
    $('#p-title').textContent = p.title;
    $('#p-role').textContent = p.role;
    $('#p-desc').textContent = p.desc;
    $('#p-bullets').innerHTML = p.bullets.map(b => `<li>${b}</li>`).join('');
    $('#p-tags').innerHTML = p.tags.map(t => `<span class="tag-chip">${t}</span>`).join('');
    const playBtn = $('#p-play'), detailBtn = $('#p-detail');
    if (p.id === 'site') {
      playBtn.innerHTML = icon('gamepad') + '<span>进入 3D 星轨广场</span>';
      detailBtn.textContent = '打开关于我 ↗';
    } else {
      playBtn.innerHTML = icon('cube') + '<span>进入 3D 体验</span>';
      detailBtn.textContent = '查看技术档案 ↗';
    }
    $('#p-visual').innerHTML = p.img
      ? `<img src="${p.img}" alt="${p.title}">`
      : `<div class="meta-card-art">
          <div><div class="l-eyebrow"><b></b>META PROJECT · 05</div><div class="mc-title">云海列车</div></div>
          <pre>engine  : Three.js + Canvas 2D
scenes  : 1 plaza + 4 robotics labs + 18 photos
offline : true (file:// supported)
status  : running right in front of you</pre>
        </div>`;
    dockButtons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  }
  renderProject(0);

  $('#p-play').onclick = () => {
    const p = showcaseProjects[activeProj];
    if (p.id === 'site') enter('hub');
    else project(p.id);
  };
  $('#p-detail').onclick = () => {
    const p = showcaseProjects[activeProj];
    openPanel(p.id === 'site' ? 'about' : p.id);
  };

  function jumpToProject(idx) {
    if (window.innerWidth <= 960) {
      renderProject(idx);
      track.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    window.scrollTo({ top: trackTop + (idx + .15) / showcaseProjects.length * scrollable, behavior: 'smooth' });
  }
  dockButtons.forEach(b => { b.onclick = () => jumpToProject(Number(b.dataset.dock)); });
  root.querySelectorAll('[data-jump-project]').forEach(b => { b.onclick = () => jumpToProject(Number(b.dataset.jumpProject)); });

  // 摄影卡片与页脚入口直接复用全站摄影馆、星轨广场和关于我面板
  root.querySelectorAll('[data-open-photo]').forEach(b => { b.onclick = () => openPanel('gallery', b.dataset.openPhoto); });
  root.querySelectorAll('[data-open-gallery]').forEach(b => { b.onclick = () => openPanel('gallery'); });
  root.querySelectorAll('[data-open-about]').forEach(b => { b.onclick = () => openPanel('about'); });
  $('#foot-enter').onclick = () => enter('hub');

  // 滚动状态同步：在 3D 场景激活期间停止改写首页滚动状态，返回首页后立即恢复
  let heroVisible = true;
  function syncScroll() {
    if (document.documentElement.classList.contains('in-scene')) return;
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const nextHero = y < document.getElementById('hero').offsetHeight;

    const mid = window.innerHeight * .48;
    let bestChap = 0, bestDist = Infinity;
    chapters.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const dist = Math.abs((r.top + r.bottom) / 2 - mid);
      if (dist < bestDist) { bestDist = dist; bestChap = i; }
    });
    let nextProject;
    if (window.innerWidth > 960) {
      const r = track.getBoundingClientRect();
      const span = Math.max(1, track.offsetHeight - window.innerHeight);
      if (r.top <= 64 && r.bottom >= window.innerHeight) {
        const ratio = Math.min(.999, Math.max(0, (64 - r.top) / span));
        nextProject=Math.min(showcaseProjects.length - 1, Math.floor(ratio * showcaseProjects.length));
      }
    }

    let cur = '#hero';
    for (const id of secIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * .38) cur = '#' + id;
    }
    // 几何信息全部读完再改写 DOM，避免滚动时交替读写触发多次同步布局。
    if (progress) progress.style.transform = 'scaleX('+Math.min(1,Math.max(0,y/maxScroll))+')';
    header?.classList.toggle('scrolled', y > 40);
    setChapter(bestChap);
    if(nextProject!==undefined)renderProject(nextProject);
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === cur));
    if (nextHero !== heroVisible) {
      heroVisible = nextHero;
      onHeroChange?.(heroVisible);
    }
  }

  window.addEventListener('scroll', syncScroll, { passive: true });
  window.addEventListener('resize',syncScroll);
  syncScroll();

  return {
    syncScroll,
    isHeroVisible: () => heroVisible
  };
}
