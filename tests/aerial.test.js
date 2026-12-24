import test from 'node:test';
import assert from 'node:assert/strict';
import { AERIAL_PRESETS, clampAerialPos, headingDegrees } from '../src/world/aerial.js';

test('航拍预设覆盖全景、地标、环绕和天际俯瞰四个机位', () => {
  assert.equal(AERIAL_PRESETS.length, 4);
  assert.equal(AERIAL_PRESETS.filter(p => p.orbit).length, 1);
  for (const preset of AERIAL_PRESETS) {
    assert.equal(preset.pos.length, 3);
    assert.ok(preset.pos[1] >= 5.5 && preset.pos[1] <= 96);
  }
});

test('航拍飞行高度与最大半径受安全边界限幅', () => {
  const low = clampAerialPos({ x: 0, y: 1.2, z: 0 });
  assert.equal(low.y, 5.5);
  const far = clampAerialPos({ x: 200, y: 150, z: 0 });
  assert.equal(far.y, 96);
  assert.ok(Math.hypot(far.x, far.z) <= 122.01);
});

test('航拍航向角输出三位零填充度数并正确归入 000–359', () => {
  assert.equal(headingDegrees(0), '000');
  assert.equal(headingDegrees(-Math.PI / 2), '090');
  assert.equal(headingDegrees(Math.PI / 2), '270');
  assert.equal(headingDegrees(Math.PI * 2), '000');
});
