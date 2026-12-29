import test from 'node:test';
import assert from 'node:assert/strict';
import { computePixelRatio, createResolutionScaler, textureAnisotropy } from '../src/world/resolution.js';

test('桌面 1080p、2K、3K 与 4K 屏幕保持原生高清，移动端控制 3D 像素预算以保帧率', () => {
  // 桌面端：完整保留原生像素比例
  assert.equal(computePixelRatio(1920, 1080, { dpr: 1, coarse: false }), 1);
  assert.equal(computePixelRatio(2560, 1440, { dpr: 1, coarse: false }), 1);
  assert.equal(computePixelRatio(1920, 1200, { dpr: 1.5, coarse: false }), 1.5);
  assert.equal(computePixelRatio(1920, 1080, { dpr: 2, coarse: false }), 2);
  assert.equal(textureAnisotropy(false), 8);

  // 移动端 3D：390×844 @ 3x 限制在 1.5x（约 74 万像素），大幅降低手机 GPU 填充压力
  assert.equal(computePixelRatio(390, 844, { dpr: 3, coarse: true }), 1.5);
  // 移动端横屏大尺寸或平板受 1.15M 像素上限控制
  const tablet = computePixelRatio(1024, 768, { dpr: 2, coarse: true });
  assert.ok(tablet > 1.1 && tablet < 1.3);
  // 移动端静态 2D 背景（#weather）保持 2x 锐利
  assert.equal(computePixelRatio(390, 844, { dpr: 3, coarse: true, mode: '2d' }), 2);
  assert.equal(textureAnisotropy(true), 4);

  // 极超高 8K 屏按像素总预算温和限幅，防止显存爆掉
  const extreme = computePixelRatio(3840, 2160, { dpr: 2, coarse: false });
  assert.ok(extreme >= 1 && extreme < 2);
});

test('桌面端自适应分辨率保守保画质（下限 0.85），移动端优先稳帧（下限 0.72）并均可平滑回升', () => {
  const desktop = createResolutionScaler({ coarse: false });
  assert.equal(desktop.scale, 1);

  // 切屏大卡顿帧 (> 0.25s) 必须被忽略
  assert.equal(desktop.sample(1.8), false);
  assert.equal(desktop.scale, 1);

  // 热身及首个低帧窗口不误降档，持续低帧在 3.6 秒内开始降档
  for (let i = 0; i < 40; i++) {
    assert.equal(desktop.sample(0.06), false);
  }
  assert.equal(desktop.scale, 1);

  for(let i=0;i<20;i++)desktop.sample(.06);
  assert.ok(desktop.scale<1);

  // 持续低帧（~16 fps）最低停在 0.85
  for (let i = 0; i < 400; i++) desktop.sample(0.062);
  assert.equal(desktop.scale, 0.85);

  // 帧率恢复 60 fps 后平滑回升到 1.0
  for (let i = 0; i < 800; i++) desktop.sample(1 / 60);
  assert.equal(desktop.scale, 1);

  // 移动端在持续 22 fps（每帧 0.045s）下更快介入并可下探到 0.72 保流畅
  const mobile = createResolutionScaler({ coarse: true });
  for (let i = 0; i < 500; i++) mobile.sample(0.045);
  assert.equal(mobile.scale, 0.72);
  // 恢复 60 fps 后平滑回升到 1.0
  for (let i = 0; i < 900; i++) mobile.sample(1 / 60);
  assert.equal(mobile.scale, 1);
});
