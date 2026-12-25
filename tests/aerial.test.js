import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AERIAL_PRESETS,
  AERIAL_MIN_PITCH,
  AERIAL_MAX_PITCH,
  AERIAL_BREAK_PX,
  aerialLook,
  clampAerialPos,
  headingDegrees,
} from '../src/world/aerial.js';

function prepareAerialLook(options = {}) {
  const canvas = new EventTarget(), captures = new Set();
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1200, height: 700 });
  canvas.setPointerCapture = id => captures.add(id);
  canvas.hasPointerCapture = id => captures.has(id);
  canvas.releasePointerCapture = id => captures.delete(id);
  const look = aerialLook(canvas, options);
  const send = (type, x, y, pointerType = 'mouse', pointerId = 1, button = 0) => canvas.dispatchEvent(Object.assign(new Event(type), {
    pointerId, pointerType, button, clientX: x, clientY: y, isPrimary: pointerId === 1,
  }));
  look.enable(true);
  return { look, send, captures };
}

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

test('航拍视角支持无按键鼠标直接转向、边缘续转与限幅，触屏仍单指拖动', () => {
  const { look, send, captures } = prepareAerialLook();
  const baseYaw = AERIAL_PRESETS[0].yaw;
  const basePitch = AERIAL_PRESETS[0].pitch;

  // 不按左键直接移动鼠标即可转动云台，不捕获鼠标
  send('pointerenter', 600, 350, 'mouse');
  send('pointermove', 850, 250, 'mouse');
  assert.equal(captures.size, 0);
  const turned = look.update(2);
  assert.ok(turned.yaw < baseYaw - .5);
  assert.ok(turned.pitch > basePitch + .15);

  // 光标移到左边缘持续向左转，离开画布立即停转
  send('pointermove', 5, 350, 'mouse');
  const beforeEdge = look.update(0).yaw;
  look.update(1);
  assert.ok(look.update(0).yaw > beforeEdge + 1);
  send('pointerleave', -10, 350, 'mouse');
  const settled = look.update(1).yaw;
  look.update(1);
  assert.ok(Math.abs(look.update(0).yaw - settled) < 1e-6);

  // 俯仰不越界
  send('pointerenter', 600, 350, 'mouse');
  send('pointermove', 600, 2200, 'mouse');
  const minView = look.update(2);
  assert.ok(minView.pitch >= AERIAL_MIN_PITCH && Math.abs(minView.pitch - AERIAL_MIN_PITCH) < 1e-6);
  send('pointermove', 600, -2200, 'mouse');
  const maxView = look.update(2);
  assert.ok(maxView.pitch <= AERIAL_MAX_PITCH && Math.abs(maxView.pitch - AERIAL_MAX_PITCH) < 1e-6);

  // 触屏使用主手指相对拖动，暂停时释放捕获
  look.reset();
  send('pointerdown', 300, 300, 'touch', 1);
  assert.ok(captures.has(1));
  send('pointermove', 160, 220, 'touch', 1);
  assert.ok(look.update(1).yaw > baseYaw + .4);
  look.enable(false);
  assert.equal(captures.size, 0);
});

test('航拍自动环绕或滑行期间忽略微小手抖，明确移动鼠标后接管视角', () => {
  let auto = true, travel = 0;
  const { look, send } = prepareAerialLook({
    onTurn(dx, dy, pointerType) {
      if (!auto) return true;
      if (pointerType === 'mouse') {
        travel += Math.hypot(dx, dy);
        if (travel < AERIAL_BREAK_PX) return false;
      }
      auto = false;
      return true;
    },
  });
  const baseYaw = AERIAL_PRESETS[0].yaw;
  send('pointerenter', 600, 350, 'mouse');
  // 轻微手抖不打断自动巡航
  send('pointermove', 604, 352, 'mouse');
  assert.equal(auto, true);
  assert.equal(look.update(1).yaw, baseYaw);
  // 明确移动超过阈值后立即接管
  send('pointermove', 660, 352, 'mouse');
  assert.equal(auto, false);
  assert.ok(look.update(1).yaw < baseYaw - .1);
});
