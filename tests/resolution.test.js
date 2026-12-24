import test from 'node:test';
import assert from 'node:assert/strict';
import { computePixelRatio, createResolutionScaler } from '../src/world/resolution.js';

test('桌面 1080p、2K、3K 与 4K 屏幕均保持原生像素比例，不再被低像素上限压糊', () => {
  // 1920×1080 @ 1x
  assert.equal(computePixelRatio(1920, 1080, { dpr: 1, coarse: false }), 1);
  // 2560×1440 @ 1x（旧上限 2.1M 会压到 0.75x）
  assert.equal(computePixelRatio(2560, 1440, { dpr: 1, coarse: false }), 1);
  // 2880×1800 @ 1.5x（CSS 1920×1200）
  assert.equal(computePixelRatio(1920, 1200, { dpr: 1.5, coarse: false }), 1.5);
  // 4K 3840×2160 @ 2x（CSS 1920×1080，旧上限 1.6/2.1M 会压到 1.0x）
  assert.equal(computePixelRatio(1920, 1080, { dpr: 2, coarse: false }), 2);
  // 旗舰手机 390×844 @ 3x 受 maxDpr=2.5 保护但依然远高于旧上限 1.65
  assert.equal(computePixelRatio(390, 844, { dpr: 3, coarse: true }), 2.5);
  // 极超高 8K 屏按像素总预算温和限幅，防止显存爆掉
  const extreme = computePixelRatio(3840, 2160, { dpr: 2, coarse: false });
  assert.ok(extreme >= 1 && extreme < 2);
});

test('自适应分辨率跳过单帧尖峰与热身期，连续低帧时最低停在 0.85 并可平滑回升', () => {
  const scaler = createResolutionScaler();
  assert.equal(scaler.scale, 1);

  // 切屏大卡顿帧 (> 0.25s) 必须被忽略
  assert.equal(scaler.sample(1.8), false);
  assert.equal(scaler.scale, 1);

  // 2.5s 热身期即使帧率较低也不误降档
  for (let i = 0; i < 40; i++) {
    assert.equal(scaler.sample(0.06), false);
  }
  assert.equal(scaler.scale, 1);

  // 热身后再连续压低到 ~16 fps（每帧 0.062s），需连续 3 个窗口才开始降档，且绝不跌破 0.85
  let drops = 0;
  for (let i = 0; i < 400; i++) {
    if (scaler.sample(0.062)) drops++;
  }
  assert.ok(drops >= 1);
  assert.equal(scaler.scale, 0.85);

  // 帧率稳定回到 60 fps（每帧 1/60s）后应平滑回升到 1.0
  for (let i = 0; i < 800; i++) {
    scaler.sample(1 / 60);
  }
  assert.equal(scaler.scale, 1);
});
