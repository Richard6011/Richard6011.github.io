import { computePixelRatio } from '../world/resolution.js';

// 后台线程没有 DOM，只有不支持离屏绘图的浏览器才走主线程画布。
function surface(w,h){
  if(typeof document==='undefined')return new OffscreenCanvas(w,h);
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  return canvas;
}

// 梵高《星空》启发的深群青、午夜蓝与克制暖黄/琥珀色调色板。
// 整体压低饱和度与明度，避免廉价荧光渐变或刺眼霓虹色，同时保留油画颜料间的冷暖层次。
export const STARRY_PALETTE = {
  // 夜空底层暗涂（午夜蓝 -> 深群青 -> 沉稳普鲁士蓝，无荧光青）
  skyStops: ['#040b1c', '#091635', '#10244e', '#17315c'],
  // 深层暗部厚涂笔触
  deepStrokes: ['#061026', '#0a1839', '#0e2049', '#132a5a', '#0c1c40'],
  // 中层主旋律群青/钴蓝笔触
  midStrokes: ['#142e64', '#1a3975', '#214580', '#2a518a', '#18356b'],
  // 涡旋迎光脊线（低饱和灰钴蓝、雾蓝、极淡暖米灰，拒绝纯白）
  crestStrokes: ['#355d8f', '#446d9b', '#567ea5', '#768ea3', '#9d8f6e'],
  // 暖黄/琥珀星光阶梯（外圈沉稳暗赭 -> 暖琥珀 -> 柔奶油金）
  amberHalo: ['#5e4f34', '#8c723f', '#b59049', '#d2ae5e', '#ebd294'],
  // 圣雷米式绵延深靛蓝山丘与深夜水色（底边自然衔接 #07111d）
  hills: ['#0c1c39', '#08142a', '#060e1f'],
  seaStops: ['#102444', '#08162c', '#07111d'],
};

// 确定性伪随机数（LCG），确保同一尺寸下每次绘制的笔触布局稳定不闪烁。
function createRng(seed = 1889) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

// 按桌面/手机宽高比规划主双涡旋、弯月、星群与地平线构图：
// 桌面端将主涡旋与弯月摆在中上及右上开阔区域，左侧文字区保持沉静深群青；
// 手机端将主涡旋与弯月抬高至上半屏，让列车上方成为流动的星夜油画，下半屏文案干净易读。
export function createStarryLayout(width, height) {
  const portrait = width < height;
  const horizonRatio = portrait ? 0.50 : 0.70;
  const horizon = height * horizonRatio;
  const unit = Math.min(width / 1.45, height);

  // 三个涡旋中心（主涡旋 + 互补副涡旋构成《星空》标志性的阴阳卷曲星云流）
  const vortices = portrait
    ? [
        { x: 0.44, y: 0.22, r: 0.14, strength: 1.25 },
        { x: 0.70, y: 0.28, r: 0.10, strength: -1.10 },
        { x: 0.19, y: 0.13, r: 0.10, strength: 0.75 },
      ]
    : [
        { x: 0.45, y: 0.29, r: 0.125, strength: 1.32 },
        { x: 0.62, y: 0.36, r: 0.095, strength: -1.15 },
        { x: 0.23, y: 0.21, r: 0.105, strength: 0.72 },
      ];

  // 右上角克制纤细的远景弯月：刻意缩小体积与光晕，避免喧宾夺主变成刺眼的“大月亮”
  const moon = portrait
    ? { x: 0.82, y: 0.12, radius: unit * 0.019, haloRadius: unit * 0.062 }
    : { x: 0.85, y: 0.175, radius: unit * 0.020, haloRadius: unit * 0.068 };

  // 精简、有主次节奏的暖琥珀星群，避开左侧文字正后方的高对比干扰区
  const rawStars = portrait
    ? [
        [0.15, 0.085, 0.72, 0.64],
        [0.32, 0.145, 0.96, 0.84],
        [0.57, 0.105, 0.86, 0.78],
        [0.68, 0.195, 0.64, 0.60],
        [0.24, 0.265, 0.60, 0.56],
        [0.52, 0.335, 0.72, 0.66],
        [0.89, 0.245, 0.58, 0.54],
        [0.11, 0.21, 0.48, 0.46],
      ]
    : [
        [0.13, 0.12, 0.56, 0.44],
        [0.31, 0.135, 0.86, 0.76],
        [0.41, 0.18, 0.66, 0.62],
        [0.56, 0.125, 1.04, 0.88],
        [0.68, 0.215, 0.82, 0.74],
        [0.74, 0.095, 0.62, 0.58],
        [0.93, 0.31, 0.60, 0.56],
        [0.52, 0.43, 0.68, 0.64],
        [0.76, 0.40, 0.58, 0.54],
      ];

  const stars = rawStars.map(([nx, ny, size, glow], idx) => ({
    x: nx * width,
    y: ny * height,
    nx,
    ny,
    // 星体晕环克制收敛，点缀在群青涡旋之间而非抢夺视觉中心
    radius: unit * (0.009 + size * 0.012),
    glow: glow * 0.82,
    phase: idx * 1.23 + 0.35,
    speed: 0.38 + (idx % 4) * 0.10,
  }));

  return {
    width,
    height,
    portrait,
    horizon,
    horizonRatio,
    unit,
    aspect: width / Math.max(1, height),
    vortices,
    moon: {
      ...moon,
      px: moon.x * width,
      py: moon.y * height,
    },
    stars,
  };
}

// 涡旋主导的连续二维流场：
// 在涡旋核附近用高斯权重平滑接管基础横风，使笔触真正盘旋成封闭的梵高式螺旋涡流，
// 而在涡旋外围自然过渡回横贯天际的 S 形星云长浪。
export function sampleStarryFlow(nx, ny, layout) {
  const aspect = layout.aspect || 1.6;
  const waveY = (layout.portrait ? 0.25 : 0.33)
    + 0.065 * Math.sin(nx * Math.PI * 2.15 - 0.6)
    - 0.032 * Math.cos(nx * Math.PI * 1.1);
  const bandDist = (ny - waveY) / (layout.portrait ? 0.17 : 0.21);
  const bandEnv = Math.exp(-bandDist * bandDist * 0.95);

  // 基础星云波浪风流（归一化）
  let windVx = 0.86 + 0.34 * bandEnv + 0.14 * Math.sin(ny * Math.PI * 3.8 + nx * 1.9);
  let windVy = (0.065 * Math.PI * 2.15 * Math.cos(nx * Math.PI * 2.15 - 0.6)
    + 0.032 * Math.PI * 1.1 * Math.sin(nx * Math.PI * 1.1)) * (0.65 + 0.65 * bandEnv)
    + 0.10 * Math.cos(nx * Math.PI * 3.4 - ny * 2.4);
  const windMag = Math.hypot(windVx, windVy) || 1;
  windVx /= windMag;
  windVy /= windMag;

  // 在各向同性像素比例空间中合成涡旋切向速度，保证宽屏与竖屏都呈现饱满正圆螺旋
  let swirlVx = 0;
  let swirlVy = 0;
  let swirlWeight = 0;
  let swirl = 0;

  for (let i = 0; i < layout.vortices.length; i++) {
    const v = layout.vortices[i];
    const dx = (nx - v.x) * aspect;
    const dy = ny - v.y;
    const dist = Math.hypot(dx, dy) + 1e-4;
    const sigma = v.r * (layout.portrait ? 1.05 : 1.18);
    const falloff = Math.exp(-(dist * dist) / (sigma * sigma));
    const sign = v.strength >= 0 ? 1 : -1;
    // 单位切向 + 轻微向内螺旋收束（0.18），形成富有动势的油画漩涡
    const tx = (-dy / dist) * sign - (dx / dist) * 0.18;
    const ty = (dx / dist) * sign - (dy / dist) * 0.18;
    const w = falloff * Math.abs(v.strength);
    swirlVx += tx * w;
    swirlVy += ty * w;
    swirlWeight += w;
    swirl = Math.max(swirl, falloff * Math.min(1, Math.abs(v.strength)));
  }

  // 弯月周边极轻的绕流，不破坏右侧主星云气流
  const mDx = (nx - layout.moon.x) * aspect;
  const mDy = ny - layout.moon.y;
  const mDist = Math.hypot(mDx, mDy) + 1e-4;
  const mEnv = Math.exp(-(mDist * mDist) / 0.0055);
  swirlVx += (-mDy / mDist) * mEnv * 0.55;
  swirlVy += (mDx / mDist) * mEnv * 0.55;
  swirlWeight += mEnv * 0.55;

  // 平滑混合基础风流与涡旋主导流（涡旋权重高时直接形成完整卷曲螺旋）
  const blend = Math.min(0.94, swirlWeight);
  let vx, vy;
  if (swirlWeight > 1e-4) {
    const sMag = Math.hypot(swirlVx, swirlVy) || 1;
    const nsx = swirlVx / sMag;
    const nsy = swirlVy / sMag;
    vx = windVx * (1 - blend) + nsx * blend;
    vy = windVy * (1 - blend) + nsy * blend;
  } else {
    vx = windVx;
    vy = windVy;
  }

  // 映射回屏幕像素坐标比例（dx 使用了 aspect 缩放，这里只需在像素步进时保持各向同性即可）
  const mag = Math.hypot(vx, vy) || 1;
  return {
    vx: vx / mag,
    vy: vy / mag,
    angle: Math.atan2(vy, vx),
    swirl: Math.min(1, swirl),
    energy: Math.min(1, bandEnv * 0.68 + swirl * 0.72),
  };
}

// 使用中点法（RK2）沿流场追踪一条弯曲油画笔触的控制点序列。
export function traceBrushStroke(startX, startY, steps, stepLen, layout) {
  const pts = [[startX, startY]];
  let x = startX;
  let y = startY;
  const invW = 1 / Math.max(1, layout.width);
  const invH = 1 / Math.max(1, layout.height);
  let energySum = 0;
  let swirlMax = 0;

  for (let i = 0; i < steps; i++) {
    const f1 = sampleStarryFlow(x * invW, y * invH, layout);
    const midX = x + f1.vx * stepLen * 0.5;
    const midY = y + f1.vy * stepLen * 0.5;
    const f2 = sampleStarryFlow(midX * invW, midY * invH, layout);
    x += f2.vx * stepLen;
    y += f2.vy * stepLen;
    pts.push([x, y]);
    energySum += f2.energy;
    if (f2.swirl > swirlMax) swirlMax = f2.swirl;
  }

  return {
    pts,
    energy: energySum / Math.max(1, steps),
    swirl: swirlMax,
  };
}

// 平滑二次贝塞尔曲线路径，消除折线棱角。
function strokeSmoothPath(ctx, pts) {
  const len = pts.length;
  if (len < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  if (len === 2) {
    ctx.lineTo(pts[1][0], pts[1][1]);
  } else {
    for (let i = 1; i < len - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
      const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.lineTo(pts[len - 1][0], pts[len - 1][1]);
  }
  ctx.stroke();
}

// 绘制有毛刷分丝和厚涂起落笔感的油画短笔触：
// 通过主体厚涂 + 细微偏移的明暗刷毛丝，摆脱矢量“圆头胶囊”的塑料感。
function drawImpastoStroke(ctx, pts, width, baseColor, highlightColor, alpha, shadowColor = null) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 轻微暗底托出颜料厚度
  if (shadowColor && width >= 2.8) {
    ctx.save();
    ctx.translate(-width * 0.10, width * 0.15);
    ctx.globalAlpha = alpha * 0.38;
    ctx.strokeStyle = shadowColor;
    ctx.lineWidth = width * 0.92;
    strokeSmoothPath(ctx, pts);
    ctx.restore();
  }

  // 主颜料笔触
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = baseColor;
  ctx.lineWidth = width;
  strokeSmoothPath(ctx, pts);

  // 两条错开的猪鬃刷丝高光脊，让中近距离观看拥有真实厚涂肌理
  if (highlightColor && width >= 2.0) {
    ctx.save();
    ctx.translate(width * 0.14, -width * 0.14);
    ctx.globalAlpha = alpha * 0.44;
    ctx.strokeStyle = highlightColor;
    ctx.lineWidth = Math.max(0.9, width * 0.30);
    strokeSmoothPath(ctx, pts);
    ctx.restore();

    if (width >= 4.2 && pts.length >= 3) {
      ctx.save();
      ctx.translate(-width * 0.08, -width * 0.06);
      ctx.globalAlpha = alpha * 0.24;
      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = Math.max(0.8, width * 0.18);
      strokeSmoothPath(ctx, pts.slice(0, pts.length - 1));
      ctx.restore();
    }
  }
}

// 沿两个主涡旋核叠加致密的螺旋笔触群，让《星空》标志性的双涡旋一目了然且与背景浑然一体。
function drawVortexSculpting(ctx, layout, rand) {
  const { width, height, unit: u } = layout;
  // 只重点雕琢前两个主/副涡旋，左侧第三涡旋保持暗沉低对比以护住标题
  for (let vi = 0; vi < 2; vi++) {
    const v = layout.vortices[vi];
    const cx = v.x * width;
    const cy = v.y * height;
    const maxR = v.r * height * (vi === 0 ? 1.55 : 1.35);
    const sign = v.strength >= 0 ? 1 : -1;
    const rings = vi === 0 ? 7 : 5;

    for (let ring = 0; ring < rings; ring++) {
      const t = (ring + 0.6) / rings;
      const rBase = maxR * (0.14 + t * 0.86);
      const count = Math.round(10 + ring * 6);
      const stepAng = (Math.PI * 2) / count;

      for (let k = 0; k < count; k++) {
        // 螺旋偏移使每圈笔触首尾相连并微微向内卷收
        const a0 = k * stepAng + ring * 0.38 * sign + (rand() - 0.5) * 0.22;
        const arcSpan = stepAng * (0.62 + rand() * 0.34) * sign;
        const pts = [];
        for (let s = 0; s <= 3; s++) {
          const frac = s / 3;
          const ang = a0 + arcSpan * frac;
          // 轻微向内螺旋衰减 + 轻度有机半径抖动
          const rad = rBase * (1 - frac * 0.065) * (0.94 + rand() * 0.10);
          pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
        }

        // 外环深群青、中环低饱和钴蓝与灰蓝、核缘点缀极克制暖灰金丝
        let col, hi;
        if (ring >= 2 && ring <= 4 && rand() < 0.24) {
          col = rand() > 0.45 ? '#547aa3' : '#738ca2';
          hi = rand() > 0.6 ? '#b89b60' : '#8da3b5';
        } else if (ring < 2) {
          col = rand() > 0.5 ? '#264c85' : '#3a6294';
          hi = '#6d8aa6';
        } else {
          col = STARRY_PALETTE.midStrokes[Math.floor(rand() * STARRY_PALETTE.midStrokes.length)];
          hi = STARRY_PALETTE.crestStrokes[Math.floor(rand() * 2)];
        }

        const w = Math.max(1.8, u * (0.0042 + (1 - t * 0.35) * 0.0046) * (0.82 + rand() * 0.36));
        const a = (0.34 + (1 - t * 0.25) * 0.28) * (0.78 + rand() * 0.32);
        drawImpastoStroke(ctx, pts, w, col, hi, a, '#061026');
      }
    }
  }
}

// 绘制油画笔触密集编织的温润星晕：
// 用多层紧密错落、有有机抖动的油画短笔触代替生硬几何圆点或机械虚线圆环。
function drawPaintedStar(ctx, star, rand, unit) {
  const { x, y, radius, glow } = star;

  // 柔和低饱和琥珀星晕底光（避免廉价霓虹扩散）
  const halo = ctx.createRadialGradient(x, y, radius * 0.05, x, y, radius * 2.15);
  halo.addColorStop(0, `rgba(242, 214, 146, ${(0.34 * glow).toFixed(3)})`);
  halo.addColorStop(0.32, `rgba(196, 156, 78, ${(0.17 * glow).toFixed(3)})`);
  halo.addColorStop(0.66, `rgba(42, 74, 124, ${(0.08 * glow).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(8, 20, 44, 0)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.15, 0, Math.PI * 2);
  ctx.fill();

  // 密集交错的 4 圈短油画弧笔触，向外自然融进群青夜空
  const rings = [
    { r: radius * 1.42, count: 16, col: '#2c5084', hi: '#5a7ca2', w: unit * 0.0036, a: 0.38 * glow },
    { r: radius * 1.04, count: 14, col: '#7c6b43', hi: '#ad8d4d', w: unit * 0.0038, a: 0.44 * glow },
    { r: radius * 0.66, count: 10, col: '#ba954c', hi: '#dec076', w: unit * 0.0038, a: 0.58 * glow },
    { r: radius * 0.33, count: 7,  col: '#d9b868', hi: '#f4e0a8', w: unit * 0.0034, a: 0.72 * glow },
  ];

  ctx.lineCap = 'round';
  for (const ring of rings) {
    const step = (Math.PI * 2) / ring.count;
    for (let i = 0; i < ring.count; i++) {
      // 有机角度与半径错位，让笔触像手工堆叠的油画晕圈而不是等距虚线
      const a0 = i * step + (rand() - 0.5) * step * 0.65;
      const span = step * (0.68 + rand() * 0.42);
      const r0 = ring.r * (0.86 + rand() * 0.28);
      const r1 = r0 * (0.94 + rand() * 0.12);
      const midA = a0 + span * 0.5;
      const pts = [
        [x + Math.cos(a0) * r0, y + Math.sin(a0) * r0],
        [x + Math.cos(midA) * ((r0 + r1) * 0.52), y + Math.sin(midA) * ((r0 + r1) * 0.52)],
        [x + Math.cos(a0 + span) * r1, y + Math.sin(a0 + span) * r1],
      ];
      drawImpastoStroke(
        ctx,
        pts,
        Math.max(1.1, ring.w * (0.76 + rand() * 0.48)),
        ring.col,
        rand() > 0.35 ? ring.hi : null,
        ring.a * (0.72 + rand() * 0.38)
      );
    }
  }

  // 星核：用多笔柔和错落的奶油暖黄小笔触堆叠成温润星心
  for (let k = 0; k < 6; k++) {
    const ang = k * 1.05 + rand() * 0.5;
    const len = radius * (0.09 + rand() * 0.12);
    const ox = (rand() - 0.5) * radius * 0.10;
    const oy = (rand() - 0.5) * radius * 0.10;
    ctx.globalAlpha = (0.55 + rand() * 0.32) * glow;
    ctx.strokeStyle = k < 3 ? '#e4c272' : '#f7e8bc';
    ctx.lineWidth = Math.max(1.3, radius * (0.13 + rand() * 0.08));
    ctx.beginPath();
    ctx.moveTo(x + ox - Math.cos(ang) * len, y + oy - Math.sin(ang) * len);
    ctx.lineTo(x + ox + Math.cos(ang) * len, y + oy + Math.sin(ang) * len);
    ctx.stroke();
  }
}

// 绘制克制纤细的油画弯月：小巧柔和的暖琥珀月牙 + 极轻两层松散油画笔触微晕，绝不喧宾夺主。
function drawPaintedMoon(ctx, layout, rand) {
  const { px: mx, py: my, radius, haloRadius } = layout.moon;
  const u = layout.unit;

  // 极克制的低饱和暖琥珀微光
  const wash = ctx.createRadialGradient(mx, my, radius * 0.25, mx, my, haloRadius * 1.35);
  wash.addColorStop(0, 'rgba(226, 190, 114, 0.18)');
  wash.addColorStop(0.36, 'rgba(176, 138, 68, 0.09)');
  wash.addColorStop(0.72, 'rgba(38, 68, 116, 0.04)');
  wash.addColorStop(1, 'rgba(8, 20, 44, 0)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = wash;
  ctx.beginPath();
  ctx.arc(mx, my, haloRadius * 1.35, 0, Math.PI * 2);
  ctx.fill();

  // 仅保留两圈松散柔和、低对比的短笔触晕圈，彻底去除刺眼的亮黄“靶心大环”
  const rings = [
    { r: haloRadius * 0.88, count: 16, col: '#284a7d', hi: '#4c719a', w: u * 0.0036, a: 0.30 },
    { r: haloRadius * 0.56, count: 12, col: '#8e7342', hi: '#b89652', w: u * 0.0034, a: 0.36 },
  ];

  for (const ring of rings) {
    const step = (Math.PI * 2) / ring.count;
    for (let i = 0; i < ring.count; i++) {
      const a0 = i * step + (rand() - 0.5) * step * 0.65;
      const span = step * (0.58 + rand() * 0.38);
      const r0 = ring.r * (0.88 + rand() * 0.24);
      const r1 = r0 * (0.94 + rand() * 0.12);
      const midA = a0 + span * 0.5;
      const pts = [
        [mx + Math.cos(a0) * r0, my + Math.sin(a0) * r0],
        [mx + Math.cos(midA) * ((r0 + r1) * 0.515), my + Math.sin(midA) * ((r0 + r1) * 0.515)],
        [mx + Math.cos(a0 + span) * r1, my + Math.sin(a0 + span) * r1],
      ];
      drawImpastoStroke(
        ctx,
        pts,
        Math.max(1.2, ring.w * (0.76 + rand() * 0.42)),
        ring.col,
        rand() > 0.45 ? ring.hi : null,
        ring.a * (0.72 + rand() * 0.36)
      );
    }
  }

  // 纤细收尖的弯月造型，不再铺设暗色圆盘底衬，避免看起来像一枚圆形徽章
  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate(-0.32);

  const rOut = radius * 0.96;
  const rIn = radius * 0.84;
  const offX = -radius * 0.30;
  const offY = -radius * 0.08;
  const size = Math.ceil(radius * 2.8);
  const half = size * 0.5;
  const moonTile = surface(size,size);
  const mc = moonTile.getContext('2d');

  // 克制的暖琥珀奶油金厚涂底色
  const mGrad = mc.createRadialGradient(half + radius * 0.2, half, radius * 0.1, half, half, rOut);
  mGrad.addColorStop(0, '#f0daa0');
  mGrad.addColorStop(0.58, '#d4af62');
  mGrad.addColorStop(1, '#ae843c');
  mc.fillStyle = mGrad;
  mc.beginPath();
  mc.arc(half, half, rOut, 0, Math.PI * 2);
  mc.fill();

  mc.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = -1.1 + rand() * 2.2;
    const rr = radius * (0.52 + rand() * 0.38);
    mc.globalAlpha = 0.28 + rand() * 0.28;
    mc.strokeStyle = rand() > 0.45 ? '#f5e4b4' : '#be9244';
    mc.lineWidth = Math.max(1.0, radius * (0.07 + rand() * 0.08));
    mc.beginPath();
    mc.arc(half, half, rr, a, a + 0.30 + rand() * 0.24);
    mc.stroke();
  }

  mc.globalCompositeOperation = 'destination-out';
  mc.globalAlpha = 1;
  mc.beginPath();
  mc.arc(half + offX, half + offY, rIn, 0, Math.PI * 2);
  mc.fill();

  ctx.globalAlpha = 0.88;
  ctx.drawImage(moonTile, -half, -half);
  ctx.restore();
}

// 绘制油画风远山与夜海：绵延的圣雷米式深靛蓝山丘 + 横向短笔触琥珀月影水波。
function drawHillsAndSea(ctx, layout, rand) {
  const { width: w, height: h, horizon, unit: u, moon } = layout;

  const seaGrad = ctx.createLinearGradient(0, horizon, 0, h);
  STARRY_PALETTE.seaStops.forEach((c, i) => seaGrad.addColorStop(i / (STARRY_PALETTE.seaStops.length - 1), c));
  ctx.globalAlpha = 1;
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, horizon - 2, w, h - horizon + 4);

  const ridgeConfigs = [
    { yOff: -u * 0.015, amp: u * 0.13, freq: 2.3, phase: 0.4, fill: STARRY_PALETTE.hills[0], rim: '#234273' },
    { yOff: u * 0.026, amp: u * 0.10, freq: 3.1, phase: 1.9, fill: STARRY_PALETTE.hills[1], rim: '#1a335e' },
    { yOff: u * 0.065, amp: u * 0.075, freq: 3.9, phase: 3.3, fill: STARRY_PALETTE.hills[2], rim: '#132648' },
  ];

  for (let layer = 0; layer < ridgeConfigs.length; layer++) {
    const cfg = ridgeConfigs[layer];
    const baseY = horizon + cfg.yOff;
    const ridgePts = [];
    const steps = 96;

    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let i = 0; i <= steps; i++) {
      const k = i / steps;
      const x = k * w;
      const valley = 0.36 + 0.64 * Math.pow(Math.abs(k * 2 - 1), 0.72);
      const undulation = 0.62
        + 0.24 * Math.sin(k * Math.PI * cfg.freq + cfg.phase)
        + 0.12 * Math.cos(k * Math.PI * (cfg.freq * 2.15) - cfg.phase * 0.7);
      const y = baseY - cfg.amp * valley * Math.max(0.15, undulation);
      ridgePts.push([x, y]);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.globalAlpha = 1;
    ctx.fillStyle = cfg.fill;
    ctx.fill();

    ctx.lineCap = 'round';
    for (let i = 1; i < ridgePts.length - 2; i += 2) {
      const p0 = ridgePts[i];
      const p1 = ridgePts[i + 2];
      ctx.globalAlpha = 0.22 + rand() * 0.15;
      ctx.strokeStyle = cfg.rim;
      ctx.lineWidth = Math.max(1.5, u * (0.0048 + rand() * 0.0038));
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1] + u * 0.006);
      ctx.lineTo(p1[0], p1[1] + u * 0.006);
      ctx.stroke();
    }
  }

  const waterTop = horizon + u * 0.055;
  const waterGrad = ctx.createLinearGradient(0, waterTop, 0, h);
  waterGrad.addColorStop(0, 'rgba(14, 32, 62, 0.88)');
  waterGrad.addColorStop(0.45, 'rgba(8, 20, 42, 0.94)');
  waterGrad.addColorStop(1, '#07111d');
  ctx.globalAlpha = 1;
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, waterTop, w, Math.max(0, h - waterTop));

  const waveCount = layout.portrait ? 200 : 320;
  ctx.lineCap = 'round';
  for (let i = 0; i < waveCount; i++) {
    const depth = Math.pow(rand(), 1.25);
    const y = waterTop + depth * (h - waterTop) * 0.92;
    const x = rand() * w;
    const moonAlign = Math.exp(-Math.pow((x - moon.px) / (u * 0.22), 2));
    const isWarm = moonAlign > 0.20 && rand() < moonAlign * 0.62;
    const len = u * (0.012 + rand() * 0.032) * (0.45 + depth * 0.82);
    const thickness = Math.max(1.1, u * (0.0020 + depth * 0.0034));

    ctx.globalAlpha = (isWarm ? 0.26 + moonAlign * 0.20 : 0.16 + rand() * 0.14) * (1 - depth * 0.55);
    ctx.strokeStyle = isWarm
      ? (rand() > 0.45 ? '#c49b52' : '#dec078')
      : (rand() > 0.5 ? '#1a3868' : '#284b7d');
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(x - len * 0.5, y);
    ctx.quadraticCurveTo(x, y + (rand() - 0.5) * thickness * 1.4, x + len * 0.5, y);
    ctx.stroke();
  }
}

// 生成 96×96 有机细微油画布肌理（无规则网格线，避免出现廉价棋盘格像素纹）。
let grainPatternCanvas = null;
function getCanvasGrain() {
  if (grainPatternCanvas) return grainPatternCanvas;
  const tile = surface(96,96);
  const g = tile.getContext('2d');
  const rng = createRng(7331);
  for (let i = 0; i < 650; i++) {
    const x = rng() * 96;
    const y = rng() * 96;
    const horizontal = rng() > 0.45;
    const len = 2 + rng() * 5;
    g.fillStyle = rng() > 0.5 ? 'rgba(255,244,218,0.018)' : 'rgba(2,8,20,0.026)';
    g.fillRect(x, y, horizontal ? len : 1, horizontal ? 1 : len);
  }
  grainPatternCanvas = tile;
  return tile;
}

// 预烘焙整幅星空油画底图 + 轻量“呼吸感”流动笔触表。
export function bakeStarryScene(width, height) {
  const layout = createStarryLayout(width, height);
  const rand = createRng(1889);
  const baseCanvas = surface(width,height);
  const ctx = baseCanvas.getContext('2d');
  const { horizon, unit: u, portrait } = layout;

  // 1. 深午夜蓝—深群青底涂
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizon + 4);
  STARRY_PALETTE.skyStops.forEach((c, i) => skyGrad.addColorStop(i / (STARRY_PALETTE.skyStops.length - 1), c));
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizon + 4);

  // 2. 第一层：宽笔刷深群青底涂，铺满整个天幕消除数码平滑渐变
  const underCount = portrait ? 560 : 820;
  for (let i = 0; i < underCount; i++) {
    const sx = rand() * width;
    const sy = rand() * (horizon * 1.04);
    const stroke = traceBrushStroke(sx, sy, 4, u * (0.014 + rand() * 0.014), layout);
    const col = STARRY_PALETTE.deepStrokes[Math.floor(rand() * STARRY_PALETTE.deepStrokes.length)];
    drawImpastoStroke(
      ctx,
      stroke.pts,
      Math.max(2.2, u * (0.009 + rand() * 0.009)),
      col,
      null,
      0.56 + rand() * 0.28
    );
  }

  // 3. 第二层：中层群青与普鲁士蓝主气流笔触，形成绵延星云波浪
  const midCount = portrait ? 720 : 1120;
  for (let i = 0; i < midCount; i++) {
    let sx, sy;
    if (rand() < 0.36) {
      const v = layout.vortices[Math.floor(rand() * layout.vortices.length)];
      const ang = rand() * Math.PI * 2;
      const dist = 0.03 + Math.pow(rand(), 0.72) * 0.24;
      sx = (v.x + Math.cos(ang) * dist / Math.max(0.7, layout.aspect * 0.65)) * width;
      sy = (v.y + Math.sin(ang) * dist) * height;
    } else {
      sx = rand() * width;
      sy = rand() * (horizon * 1.02);
    }
    if (sy > horizon * 1.04 || sy < -u * 0.04) continue;

    const stroke = traceBrushStroke(sx, sy, 4, u * (0.0095 + rand() * 0.011), layout);
    const inQuietTextZone = portrait
      ? (sy > height * 0.45)
      : (sx < width * 0.39 && sy > height * 0.25);

    let col, hi;
    if (!inQuietTextZone && stroke.swirl > 0.38 && rand() < 0.34) {
      col = STARRY_PALETTE.crestStrokes[Math.floor(rand() * 3)];
      hi = STARRY_PALETTE.crestStrokes[Math.min(4, Math.floor(rand() * 3) + 2)];
    } else if (!inQuietTextZone && stroke.energy > 0.62 && rand() < 0.13) {
      col = '#7a6c4e';
      hi = '#b69554';
    } else {
      col = STARRY_PALETTE.midStrokes[Math.floor(rand() * STARRY_PALETTE.midStrokes.length)];
      hi = inQuietTextZone ? null : STARRY_PALETTE.crestStrokes[Math.floor(rand() * 2)];
    }

    const alpha = (inQuietTextZone ? 0.30 : 0.44) + rand() * (inQuietTextZone ? 0.20 : 0.30);
    drawImpastoStroke(
      ctx,
      stroke.pts,
      Math.max(1.6, u * (0.0044 + rand() * 0.0054)),
      col,
      hi,
      alpha,
      inQuietTextZone ? null : '#061026'
    );
  }

  // 4. 第三层：重点雕琢双主涡旋的盘旋螺旋结构，强化《星空》核心视觉记忆点
  drawVortexSculpting(ctx, layout, rand);

  // 5. 第四层：细碎高光脊丝，连接星云波浪与双涡旋边界
  const fineCount = portrait ? 240 : 380;
  for (let i = 0; i < fineCount; i++) {
    const sx = (portrait ? 0.06 + rand() * 0.88 : 0.26 + rand() * 0.72) * width;
    const sy = (0.04 + rand() * (layout.horizonRatio - 0.08)) * height;
    const stroke = traceBrushStroke(sx, sy, 4, u * (0.008 + rand() * 0.009), layout);
    if (stroke.energy < 0.32) continue;
    const warmTint = stroke.swirl > 0.50 && rand() < 0.22;
    const col = warmTint
      ? (rand() > 0.4 ? '#9e8452' : '#c09f5c')
      : STARRY_PALETTE.crestStrokes[Math.floor(rand() * 3)];
    drawImpastoStroke(
      ctx,
      stroke.pts,
      Math.max(1.1, u * (0.0022 + rand() * 0.0026)),
      col,
      null,
      warmTint ? 0.26 + rand() * 0.20 : 0.22 + rand() * 0.20
    );
  }

  // 独立随机序列确保点缀星尘不会改变后续油画笔触。细星只烘焙一次，避免逐帧闪烁。
  const dust=createRng(512);
  for(let i=0;i<(portrait?95:270);i++){
    const x=dust()*width,y=dust()*horizon;
    const r=Math.max(.55,u*.0019)*(.32+dust()**3);
    ctx.globalAlpha=(.3+dust()*.55)*(!portrait&&x<.35*width?.52:1);
    ctx.fillStyle=i%3?'#c0d7ff':'#ffe4a2';
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
  // 6. 密集笔触星晕与雕塑感暖金弯月
  for (const star of layout.stars) {
    drawPaintedStar(ctx, star, rand, u);
  }
  drawPaintedMoon(ctx, layout, rand);

  // 7. 远山与夜海倒影
  drawHillsAndSea(ctx, layout, rand);

  // 8. 有机油画布细微肌理（无网格感）
  const grain = getCanvasGrain();
  if (grain) {
    const pattern = ctx.createPattern(grain, 'repeat');
    if (pattern) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, width, height);
    }
  }

  // 9. 文字区柔暗径向压低亮度，配合 CSS 遮罩确保标题与按钮清晰易读
  ctx.globalAlpha = 1;
  const vx = portrait ? width * 0.50 : width * 0.24;
  const vy = portrait ? height * 0.66 : height * 0.49;
  const vr = portrait ? Math.max(width, height) * 0.58 : Math.max(width * 0.44, height * 0.62);
  const scrim = ctx.createRadialGradient(vx, vy, vr * 0.08, vx, vy, vr);
  scrim.addColorStop(0, 'rgba(5, 11, 24, 0.44)');
  scrim.addColorStop(0.55, 'rgba(6, 14, 30, 0.22)');
  scrim.addColorStop(1, 'rgba(7, 17, 29, 0)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, width, height);

  // 10. 预生成少量缓慢“呼吸”流动笔触（沿涡旋与星云流线预采样，动画帧极低开销）
  const flowCount = portrait ? 75 : 115;
  const flowStrokes = [];
  for (let i = 0; i < flowCount; i++) {
    let sx, sy;
    if (i < flowCount * 0.60) {
      const v = layout.vortices[i % 2];
      const ang = rand() * Math.PI * 2;
      const dist = 0.025 + rand() * 0.17;
      sx = (v.x + Math.cos(ang) * dist / Math.max(0.7, layout.aspect * 0.65)) * width;
      sy = (v.y + Math.sin(ang) * dist) * height;
    } else {
      sx = (portrait ? 0.05 + rand() * 0.90 : 0.22 + rand() * 0.76) * width;
      sy = (0.04 + rand() * (layout.horizonRatio - 0.10)) * height;
    }
    if (sy < 0 || sy > horizon * 0.96) continue;

    const track = traceBrushStroke(sx, sy, 12, u * 0.0095, layout);
    const warm = track.swirl > 0.42 && rand() < 0.22;
    const quiet = !portrait && sx < width * 0.36 && sy > height * 0.26;
    flowStrokes.push({
      pts: track.pts,
      width: Math.max(1.2, u * (0.0026 + rand() * 0.0032)),
      color: warm
        ? (rand() > 0.4 ? '#c4a158' : '#a4864b')
        : (rand() > 0.45 ? '#4c76a3' : '#305a8f'),
      // 极克制的流动节奏（单周期约 24–42 秒），像油画在缓慢呼吸
      speed: 0.022 + rand() * 0.018,
      phase: rand(),
      alpha: (quiet ? 0.10 : warm ? 0.25 : 0.22) + rand() * 0.09,
    });
  }

  return {
    baseCanvas,
    layout,
    flowStrokes,
  };
}

// 底图留在独立画布，只刷新透明的星光与笔触，避免每帧拷贝整幅油画。
export function renderStarryFrame(ctx, baked, timeSec) {
  const { layout, flowStrokes } = baked;
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, layout.width, layout.height);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < flowStrokes.length; i++) {
    const s = flowStrokes[i];
    const progress = (s.phase + timeSec * s.speed) % 1;
    const fade = Math.sin(progress * Math.PI);
    const alpha = s.alpha * fade;
    if (alpha < 0.015) continue;

    const maxStart = s.pts.length - 4;
    const fIdx = progress * maxStart;
    const idx = Math.floor(fIdx);
    const frac = fIdx - idx;
    const p0 = s.pts[idx];
    const p1 = s.pts[idx + 1];
    const p2 = s.pts[idx + 2];
    const p3 = s.pts[idx + 3];
    const startX = p0[0] + (p1[0] - p0[0]) * frac;
    const startY = p0[1] + (p1[1] - p0[1]) * frac;
    const endX = p2[0] + (p3[0] - p2[0]) * frac;
    const endY = p2[1] + (p3[1] - p2[1]) * frac;

    ctx.globalAlpha = alpha;
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(p1[0], p1[1], (p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5);
    ctx.quadraticCurveTo(p2[0], p2[1], endX, endY);
    ctx.stroke();
  }

  // 星光与弯月极缓慢的暖琥珀呼吸（柔和微光起伏，不再叠加生硬外环线）
  for (let i = 0; i < layout.stars.length; i++) {
    const star = layout.stars[i];
    const breath = 0.5 + 0.5 * Math.sin(timeSec * star.speed + star.phase);
    const pulseAlpha = (0.04 + 0.13 * breath) * star.glow;
    const grad = ctx.createRadialGradient(
      star.x,
      star.y,
      star.radius * 0.05,
      star.x,
      star.y,
      star.radius * (1.2 + 0.24 * breath)
    );
    grad.addColorStop(0, `rgba(246, 224, 166, ${(pulseAlpha * 1.45).toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(216, 174, 92, ${(pulseAlpha * 0.62).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(216, 174, 92, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius * 1.5, 0, Math.PI * 2);
    ctx.fill();
    // 只点亮少数主星，十字星芒由两条细椭圆绘制，沿用星晕呼吸节奏。
    if(star.glow>.6){
      ctx.globalAlpha=.38+breath*.45;
      ctx.fillStyle='#fff0be';
      const length=star.radius*(.44+.42*breath);
      ctx.beginPath();
      ctx.ellipse(star.x,star.y,length,length*.08,0,0,Math.PI*2);
      ctx.ellipse(star.x,star.y,length*.08,length*1.45,0,0,Math.PI*2);
      ctx.fill();
    }
  }

  const moonBreath = 0.5 + 0.5 * Math.sin(timeSec * 0.34 + 1.1);
  const { px: mx, py: my, radius, haloRadius } = layout.moon;
  const moonGlow = ctx.createRadialGradient(mx, my, radius * 0.3, mx, my, haloRadius * (1.0 + 0.08 * moonBreath));
  moonGlow.addColorStop(0, `rgba(235, 206, 138, ${(0.035 + 0.04 * moonBreath).toFixed(3)})`);
  moonGlow.addColorStop(0.55, `rgba(196, 156, 78, ${(0.015 + 0.025 * moonBreath).toFixed(3)})`);
  moonGlow.addColorStop(1, 'rgba(196, 156, 78, 0)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(mx, my, haloRadius * 1.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 1;
}

// 计算星空画布物理渲染倍率：油画笔触不需要 4K 超采样，适度限幅兼顾锐利度、首屏烘焙速度与每帧拷贝开销。
export function starryPixelRatio(cssW, cssH) {
  return computePixelRatio(cssW, cssH, {
    mode: '2d',
    maxDpr: 1.75,
    maxPixels: 2_600_000,
  });
}

// ============ 360° 三维广场等距柱状油画夜穹 ============
// 与首页共享同一套深群青/午夜蓝/克制暖琥珀油画体系，让玩家进入星轨广场后抬头即见完整的梵高涡旋油画苍穹。

// 规划 360° 全景天穹构图：
// u = 0.5 正对北侧（-Z，广场出生朝向），v = 0 为天顶，v = 0.5 为地平线。
// 所有坐标在 u 方向严格按 1.0 周期首尾衔接，确保 360° 环视零接缝。
export function createStarryDomeLayout(width, height) {
  const horizon = height * 0.5;
  const unit = height * 0.54;

  // 五组绕天球排布的涡旋（正北双主涡旋呼应《星空》中心阴阳漩涡，东/西/南侧各布副涡旋让任意朝向都有层次）
  const vortices = [
    { u: 0.44, v: 0.30, r: 0.088, strength: 1.32 },
    { u: 0.54, v: 0.35, r: 0.072, strength: -1.18 },
    { u: 0.77, v: 0.31, r: 0.082, strength: 1.15 },
    { u: 0.18, v: 0.32, r: 0.080, strength: -1.12 },
    { u: 0.94, v: 0.27, r: 0.068, strength: 0.92 },
  ];

  // 小巧克制的暖琥珀弯月，位于北偏东（与广场三维月光方向一致），绝不做刺眼大圆盘
  const moon = {
    u: 0.59,
    v: 0.275,
    px: 0.59 * width,
    py: 0.275 * height,
    radius: height * 0.0155,
    haloRadius: height * 0.052,
  };

  // 均匀错落分布于 360° 上半球的 18 颗暖琥珀油画星晕（仰角约 14°–64°）
  const rawStars = [
    [0.06, 0.25, 0.85, 0.76],
    [0.12, 0.38, 0.65, 0.62],
    [0.24, 0.20, 0.95, 0.82],
    [0.31, 0.34, 0.72, 0.68],
    [0.37, 0.23, 0.90, 0.80],
    [0.48, 0.21, 1.05, 0.86],
    [0.52, 0.41, 0.68, 0.64],
    [0.64, 0.36, 0.84, 0.76],
    [0.68, 0.21, 0.78, 0.72],
    [0.73, 0.41, 0.64, 0.60],
    [0.83, 0.22, 0.96, 0.84],
    [0.89, 0.36, 0.74, 0.68],
    [0.98, 0.21, 0.82, 0.74],
    [0.29, 0.14, 0.62, 0.58],
    [0.57, 0.15, 0.70, 0.64],
    [0.79, 0.15, 0.66, 0.60],
    [0.41, 0.42, 0.60, 0.56],
    [0.15, 0.16, 0.68, 0.62],
  ];

  const stars = rawStars.map(([u, v, size, glow]) => ({
    u,
    v,
    x: u * width,
    y: v * height,
    radius: height * (0.008 + size * 0.0095),
    glow: glow * 0.84,
  }));

  return { width, height, horizon, unit, vortices, moon, stars };
}

// 严格按 u ∈ [0, 1) 周期连续的 360° 球面涡旋流场，确保跨过经度 0/2π 接缝时切向量完全一致。
export function sampleDomeFlow(u, v, layout) {
  const nu = ((u % 1) + 1) % 1;
  const tau = Math.PI * 2;
  // 沿整周做 2 次柔和起伏的星云主浪（整数倍周期保证 0 与 1 处数值和导数完全重合）
  const waveV = 0.31 + 0.048 * Math.sin(nu * tau * 2 - 0.5) - 0.022 * Math.cos(nu * tau);
  const bandDist = (v - waveV) / 0.135;
  const bandEnv = Math.exp(-bandDist * bandDist * 0.95);

  let windVx = 0.88 + 0.32 * bandEnv + 0.10 * Math.sin(v * tau * 3.5 + nu * tau);
  let windVy = (0.048 * tau * 2 * Math.cos(nu * tau * 2 - 0.5)
    + 0.022 * tau * Math.sin(nu * tau)) * 0.28 * (0.65 + 0.6 * bandEnv);
  const wMag = Math.hypot(windVx, windVy) || 1;
  windVx /= wMag;
  windVy /= wMag;

  let swirlVx = 0;
  let swirlVy = 0;
  let swirlWeight = 0;
  let swirl = 0;

  // 等距柱状贴图宽高比 2:1，按最短环绕经度差乘以 2 映射到近似各向同性距离
  for (let i = 0; i < layout.vortices.length; i++) {
    const vt = layout.vortices[i];
    let du = nu - vt.u;
    if (du > 0.5) du -= 1;
    if (du < -0.5) du += 1;
    const dx = du * 2;
    const dy = v - vt.v;
    const dist = Math.hypot(dx, dy) + 1e-4;
    const sigma = vt.r * 1.15;
    const falloff = Math.exp(-(dist * dist) / (sigma * sigma));
    const sign = vt.strength >= 0 ? 1 : -1;
    const tx = (-dy / dist) * sign - (dx / dist) * 0.18;
    const ty = (dx / dist) * sign - (dy / dist) * 0.18;
    const w = falloff * Math.abs(vt.strength);
    swirlVx += tx * w;
    swirlVy += ty * w;
    swirlWeight += w;
    swirl = Math.max(swirl, falloff * Math.min(1, Math.abs(vt.strength)));
  }

  const blend = Math.min(0.94, swirlWeight);
  let vx, vy;
  if (swirlWeight > 1e-4) {
    const sMag = Math.hypot(swirlVx, swirlVy) || 1;
    vx = windVx * (1 - blend) + (swirlVx / sMag) * blend;
    vy = windVy * (1 - blend) + (swirlVy / sMag) * blend;
  } else {
    vx = windVx;
    vy = windVy;
  }

  const mag = Math.hypot(vx, vy) || 1;
  return {
    vx: vx / mag,
    vy: vy / mag,
    swirl: Math.min(1, swirl),
    energy: Math.min(1, bandEnv * 0.68 + swirl * 0.72),
  };
}

// 跨左右边界无缝绘制辅助：若笔触触及 0 或 width 边缘，同时在另一端补绘偏移副本。
function drawWrappedStroke(ctx, pts, width, baseColor, highlightColor, alpha, shadowColor, canvasW) {
  let minX = Infinity;
  let maxX = -Infinity;
  for (let i = 0; i < pts.length; i++) {
    if (pts[i][0] < minX) minX = pts[i][0];
    if (pts[i][0] > maxX) maxX = pts[i][0];
  }
  const pad = width + 4;
  drawImpastoStroke(ctx, pts, width, baseColor, highlightColor, alpha, shadowColor);
  if (minX < pad) {
    const shifted = pts.map(([x, y]) => [x + canvasW, y]);
    drawImpastoStroke(ctx, shifted, width, baseColor, highlightColor, alpha, shadowColor);
  }
  if (maxX > canvasW - pad) {
    const shifted = pts.map(([x, y]) => [x - canvasW, y]);
    drawImpastoStroke(ctx, shifted, width, baseColor, highlightColor, alpha, shadowColor);
  }
}

function traceDomeStroke(startX, startY, steps, stepLen, layout) {
  const pts = [[startX, startY]];
  let x = startX;
  let y = startY;
  const invW = 1 / Math.max(1, layout.width);
  const invH = 1 / Math.max(1, layout.height);
  let energySum = 0;
  let swirlMax = 0;

  for (let i = 0; i < steps; i++) {
    const v1 = Math.max(0.02, Math.min(0.495, y * invH));
    const f1 = sampleDomeFlow(x * invW, v1, layout);
    // 贴近天顶时拉宽水平步长以抵消球面极点收拢，避免抬头仰望出现星放射畸变
    const polarBoost = 1 / Math.max(0.32, Math.sin(v1 * Math.PI));
    const midX = x + f1.vx * stepLen * 0.5 * Math.min(2.4, polarBoost);
    const midY = y + f1.vy * stepLen * 0.5;
    const v2 = Math.max(0.02, Math.min(0.495, midY * invH));
    const f2 = sampleDomeFlow(midX * invW, v2, layout);
    x += f2.vx * stepLen * Math.min(2.4, polarBoost);
    y += f2.vy * stepLen;
    pts.push([x, y]);
    energySum += f2.energy;
    if (f2.swirl > swirlMax) swirlMax = f2.swirl;
  }

  return {
    pts,
    energy: energySum / Math.max(1, steps),
    swirl: swirlMax,
  };
}

// 预烘焙 360° 无缝等距柱状梵高星空油画贴图，供三维星轨广场天穹单次纹理采样。
export function bakeStarryDome(width = 2048, height = 1024) {
  const layout = createStarryDomeLayout(width, height);
  const rand = createRng(188906);
  const canvas = surface(width,height);
  const ctx = canvas.getContext('2d');
  const { horizon, unit: u } = layout;

  // 1. 深午夜蓝—深群青上下半球底涂（下半球自然过渡到星夜雾色 #10203d 与深海色）
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0.0, '#040a1a');
  skyGrad.addColorStop(0.18, '#081533');
  skyGrad.addColorStop(0.38, '#10244e');
  skyGrad.addColorStop(0.50, '#162f5a');
  skyGrad.addColorStop(0.62, '#10203d');
  skyGrad.addColorStop(1.0, '#07111d');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. 第一层：大笔刷深群青底涂，铺满整个上半球并延伸过地平线，消除数码渐变感
  const underCount = width >= 1800 ? 1150 : 760;
  for (let i = 0; i < underCount; i++) {
    const sx = rand() * width;
    const sy = (0.02 + rand() * 0.51) * height;
    const stroke = traceDomeStroke(sx, sy, 4, u * (0.017 + rand() * 0.015), layout);
    const col = STARRY_PALETTE.deepStrokes[Math.floor(rand() * STARRY_PALETTE.deepStrokes.length)];
    drawWrappedStroke(
      ctx,
      stroke.pts,
      Math.max(2.6, u * (0.012 + rand() * 0.010)),
      col,
      null,
      0.56 + rand() * 0.28,
      null,
      width
    );
  }

  // 3. 第二层：中层群青与普鲁士蓝主星云波浪笔触
  const midCount = width >= 1800 ? 1750 : 1120;
  for (let i = 0; i < midCount; i++) {
    let sx, sy;
    if (rand() < 0.34) {
      const vt = layout.vortices[Math.floor(rand() * layout.vortices.length)];
      const ang = rand() * Math.PI * 2;
      const dist = 0.015 + Math.pow(rand(), 0.72) * 0.14;
      sx = (((vt.u + Math.cos(ang) * dist * 0.5) % 1) + 1) % 1 * width;
      sy = (vt.v + Math.sin(ang) * dist) * height;
    } else {
      sx = rand() * width;
      sy = (0.05 + rand() * 0.45) * height;
    }
    if (sy < height * 0.03 || sy > horizon * 1.03) continue;

    const stroke = traceDomeStroke(sx, sy, 4, u * (0.012 + rand() * 0.012), layout);
    const nearZenith = sy < height * 0.14;

    let col, hi;
    if (!nearZenith && stroke.swirl > 0.36 && rand() < 0.36) {
      col = STARRY_PALETTE.crestStrokes[Math.floor(rand() * 3)];
      hi = STARRY_PALETTE.crestStrokes[Math.min(4, Math.floor(rand() * 3) + 2)];
    } else if (!nearZenith && stroke.energy > 0.62 && rand() < 0.15) {
      col = '#7a6c4e';
      hi = '#b69554';
    } else {
      col = STARRY_PALETTE.midStrokes[Math.floor(rand() * STARRY_PALETTE.midStrokes.length)];
      hi = nearZenith ? null : STARRY_PALETTE.crestStrokes[Math.floor(rand() * 2)];
    }

    drawWrappedStroke(
      ctx,
      stroke.pts,
      Math.max(1.8, u * (0.0056 + rand() * 0.0062)),
      col,
      hi,
      (nearZenith ? 0.34 : 0.48) + rand() * 0.28,
      nearZenith ? null : '#061026',
      width
    );
  }

  // 4. 第三层：五组 360° 涡旋螺旋精雕，确保抬头与转身四面八方都能看到极具辨识度的梵高旋涡
  for (let vi = 0; vi < layout.vortices.length; vi++) {
    const vt = layout.vortices[vi];
    const cx = vt.u * width;
    const cy = vt.v * height;
    const maxR = vt.r * height * (vi < 2 ? 1.52 : 1.32);
    const sign = vt.strength >= 0 ? 1 : -1;
    const rings = vi < 2 ? 7 : 5;

    for (let ring = 0; ring < rings; ring++) {
      const t = (ring + 0.6) / rings;
      const rBase = maxR * (0.14 + t * 0.86);
      const count = Math.round(10 + ring * 6);
      const stepAng = (Math.PI * 2) / count;

      for (let k = 0; k < count; k++) {
        const a0 = k * stepAng + ring * 0.36 * sign + (rand() - 0.5) * 0.22;
        const arcSpan = stepAng * (0.62 + rand() * 0.34) * sign;
        // 球面纬度余弦补偿：在等距柱状图上按 1/cos(lat) 预拉伸水平坐标，贴到天球后呈正圆涡旋无挤压。
        const lat = (0.5 - vt.v) * Math.PI;
        const xStretch = 1 / Math.max(0.45, Math.cos(lat));
        const pts = [];
        for (let s = 0; s <= 3; s++) {
          const frac = s / 3;
          const ang = a0 + arcSpan * frac;
          const rad = rBase * (1 - frac * 0.065) * (0.94 + rand() * 0.10);
          pts.push([cx + Math.cos(ang) * rad * xStretch, cy + Math.sin(ang) * rad]);
        }

        let col, hi;
        if (ring >= 2 && ring <= 4 && rand() < 0.26) {
          col = rand() > 0.45 ? '#547aa3' : '#738ca2';
          hi = rand() > 0.58 ? '#b89b60' : '#8da3b5';
        } else if (ring < 2) {
          col = rand() > 0.5 ? '#264c85' : '#3a6294';
          hi = '#6d8aa6';
        } else {
          col = STARRY_PALETTE.midStrokes[Math.floor(rand() * STARRY_PALETTE.midStrokes.length)];
          hi = STARRY_PALETTE.crestStrokes[Math.floor(rand() * 2)];
        }

        const w = Math.max(1.8, u * (0.0052 + (1 - t * 0.35) * 0.0052) * (0.82 + rand() * 0.36));
        const a = (0.36 + (1 - t * 0.25) * 0.28) * (0.78 + rand() * 0.32);
        drawWrappedStroke(ctx, pts, w, col, hi, a, '#061026', width);
      }
    }
  }

  // 5. 第四层：细碎高光脊丝，衔接星云主浪与涡旋
  const fineCount = width >= 1800 ? 520 : 340;
  for (let i = 0; i < fineCount; i++) {
    const sx = rand() * width;
    const sy = (0.12 + rand() * 0.36) * height;
    const stroke = traceDomeStroke(sx, sy, 4, u * (0.010 + rand() * 0.010), layout);
    if (stroke.energy < 0.32) continue;
    const warmTint = stroke.swirl > 0.48 && rand() < 0.22;
    const col = warmTint
      ? (rand() > 0.4 ? '#9e8452' : '#c09f5c')
      : STARRY_PALETTE.crestStrokes[Math.floor(rand() * 3)];
    drawWrappedStroke(
      ctx,
      stroke.pts,
      Math.max(1.2, u * (0.0028 + rand() * 0.0032)),
      col,
      null,
      warmTint ? 0.28 + rand() * 0.20 : 0.24 + rand() * 0.20,
      null,
      width
    );
  }

  // 6. 360° 密集笔触暖琥珀星群与克制小弯月（按 1/cos(lat) 水平预拉伸抵消球面高仰角压缩，并自动跨接缝补绘）
  const drawDomeItem = (cx, cy, fn) => {
    const lat = (0.5 - cy / height) * Math.PI;
    const xStretch = 1 / Math.max(0.45, Math.cos(lat));
    const drawAt = ox => {
      ctx.save();
      ctx.translate(cx + ox, cy);
      ctx.scale(xStretch, 1);
      ctx.translate(-cx, -cy);
      fn();
      ctx.restore();
    };
    drawAt(0);
    const margin = u * 0.16 * xStretch;
    if (cx < margin) drawAt(width);
    else if (cx > width - margin) drawAt(-width);
  };

  for (const star of layout.stars) {
    drawDomeItem(star.x, star.y, () => drawPaintedStar(ctx, star, rand, u));
  }
  drawDomeItem(layout.moon.px, layout.moon.py, () => drawPaintedMoon(ctx, layout, rand));

  // 7. 地平线附近横向油画暮雾笔触，使油画夜穹与三维云海、远山雾效融为一体
  ctx.lineCap = 'round';
  for (let i = 0; i < 240; i++) {
    const x = rand() * width;
    const y = horizon * (0.92 + rand() * 0.14);
    const len = u * (0.025 + rand() * 0.055);
    const pts = [
      [x - len * 0.5, y],
      [x, y + (rand() - 0.5) * u * 0.006],
      [x + len * 0.5, y],
    ];
    drawWrappedStroke(
      ctx,
      pts,
      Math.max(2, u * (0.006 + rand() * 0.008)),
      rand() > 0.5 ? '#122647' : '#18335c',
      null,
      0.34 + rand() * 0.22,
      null,
      width
    );
  }

  // 8. 叠加极轻的有机画布肌理
  const grain = getCanvasGrain();
  if (grain) {
    const pattern = ctx.createPattern(grain, 'repeat');
    if (pattern) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, width, height);
    }
  }

  ctx.globalAlpha = 1;
  return canvas;
}
