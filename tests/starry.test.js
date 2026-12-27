import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STARRY_PALETTE,
  createStarryLayout,
  sampleStarryFlow,
  traceBrushStroke,
  starryPixelRatio,
  createStarryDomeLayout,
  sampleDomeFlow,
} from '../src/cover/starry.js';
import { panoramas } from '../src/cover/sky.js';

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

test('星夜调色板采用深群青/午夜蓝主调与克制暖琥珀星光，不含刺眼亮青', () => {
  const night = panoramas[2];
  assert.equal(night.name, '星夜环线');
  for (const hex of STARRY_PALETTE.skyStops) {
    const [r, g, b] = hexToRgb(hex);
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    assert.ok(b > r && b > g, `夜空底色应偏向群青/午夜蓝: ${hex}`);
    assert.ok(luma < 72, `夜空底色明度过高，可能影响文字可读性: ${hex} (${luma.toFixed(1)})`);
  }
  const [gr, gg, gb] = hexToRgb(night.glow);
  assert.ok(gr > gg && gg > gb, `星夜主星光应为暖黄/琥珀色而非青白色: ${night.glow}`);
});

test('星空构图在桌面端与手机端自适应排布涡旋、弯月与星群', () => {
  const desktop = createStarryLayout(1920, 1080);
  const mobile = createStarryLayout(780, 1688);

  assert.equal(desktop.portrait, false);
  assert.equal(mobile.portrait, true);
  assert.ok(desktop.horizonRatio > mobile.horizonRatio);
  assert.equal(desktop.vortices.length, 3);
  assert.equal(mobile.vortices.length, 3);
  assert.ok(desktop.moon.px > desktop.width * 0.7, '桌面端弯月应位于右上方避免压住标题');
  assert.ok(mobile.moon.py < mobile.horizon, '移动端弯月应位于地平线以上');

  for (const layout of [desktop, mobile]) {
    for (const star of layout.stars) {
      assert.ok(star.x > 0 && star.x < layout.width);
      assert.ok(star.y > 0 && star.y < layout.horizon);
      assert.ok(star.radius > 0);
    }
  }
});

test('涡旋矢量场输出单位切向量并在涡旋四周形成闭合旋转方向感', () => {
  const layout = createStarryLayout(1600, 900);
  const v = layout.vortices[0];
  const samples = [
    [v.x + 0.04, v.y],
    [v.x - 0.04, v.y],
    [v.x, v.y + 0.05],
    [v.x, v.y - 0.05],
  ];

  const vectors = samples.map(([nx, ny]) => sampleStarryFlow(nx, ny, layout));
  for (const f of vectors) {
    const len = Math.hypot(f.vx, f.vy);
    assert.ok(Math.abs(len - 1) < 1e-6, '流场方向应归一化为单位向量');
    assert.ok(Number.isFinite(f.angle));
    assert.ok(f.swirl > 0.25, '涡旋附近应检测到明显的旋转强度');
  }
  // 左右两侧切向量在竖直分量上应呈相反趋势（形成涡旋环绕）
  assert.ok(vectors[0].vy * vectors[1].vy < 0, '涡旋左右两侧应呈反向切向环绕');
});

test('笔触追踪器沿流场生成连续平滑的曲线控制点', () => {
  const layout = createStarryLayout(1440, 900);
  const stroke = traceBrushStroke(720, 270, 6, 12, layout);
  assert.equal(stroke.pts.length, 7);
  for (let i = 1; i < stroke.pts.length; i++) {
    const dist = Math.hypot(
      stroke.pts[i][0] - stroke.pts[i - 1][0],
      stroke.pts[i][1] - stroke.pts[i - 1][1]
    );
    assert.ok(dist > 10 && dist < 14, `单步笔触长度应接近步长: ${dist}`);
  }
});

test('星空画布渲染倍率控制像素预算以保障滚动与首屏流畅度', () => {
  const r4k = starryPixelRatio(3840, 2160);
  assert.ok(3840 * 2160 * r4k * r4k <= 2_650_000, '4K 视口下应限制总像素预算');
  const r1080 = starryPixelRatio(1920, 1080);
  assert.ok(r1080 >= 1 && r1080 <= 1.75);
});

test('三维广场 360° 油画夜穹流场在经度 0/1 边界完全连续且构图克制', () => {
  const dome = createStarryDomeLayout(2048, 1024);
  assert.equal(dome.vortices.length, 5);
  assert.ok(dome.moon.radius < dome.height * 0.02, '广场弯月半径应克制，避免变成巨大圆盘');
  assert.ok(dome.moon.py < dome.horizon);
  for (const star of dome.stars) {
    assert.ok(star.y > 0 && star.y < dome.horizon, '星群应位于上半球天穹');
  }

  // 在多个仰角上验证 u=0 与 u=1 处切向量严格一致，确保 360° 环视零接缝
  for (const v of [0.16, 0.28, 0.38, 0.46]) {
    const f0 = sampleDomeFlow(0, v, dome);
    const f1 = sampleDomeFlow(1, v, dome);
    assert.ok(Math.abs(f0.vx - f1.vx) < 1e-6 && Math.abs(f0.vy - f1.vy) < 1e-6, `u=0 与 u=1 在 v=${v} 处流向应一致`);
    assert.ok(Math.abs(Math.hypot(f0.vx, f0.vy) - 1) < 1e-6);
  }
});
