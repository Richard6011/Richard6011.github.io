import * as T from 'three';
import { createFreeLook } from './free-look.js';

// 四个电影级航拍机位：广场全景、摩天轮与列车、自动环绕巡航、天际俯瞰。
export const AERIAL_PRESETS = [
  { name: '广场全景', pos: [14, 23, 52], yaw: .26, pitch: -.44, orbit: false },
  { name: '摩天轮与列车', pos: [48, 15.5, -14], yaw: .72, pitch: -.18, orbit: false },
  { name: '云海环绕', pos: [0, 26, 58], yaw: 0, pitch: -.39, orbit: true },
  { name: '天际俯瞰', pos: [0, 92, 18], yaw: 0, pitch: -1.36, orbit: false },
];

export const AERIAL_MIN_PITCH = -1.46;
export const AERIAL_MAX_PITCH = .55;
// 自动环绕或机位平滑滑行中，需超过轻微手抖阈值再切入自由云台，避免点“换机位”后误打断巡航。
export const AERIAL_BREAK_PX = 14;

export function aerialLook(canvas, options = {}) {
  return createFreeLook(canvas, {
    yaw: AERIAL_PRESETS[0].yaw,
    pitch: AERIAL_PRESETS[0].pitch,
    minPitch: AERIAL_MIN_PITCH,
    maxPitch: AERIAL_MAX_PITCH,
    // 航拍需兼顾点击画面中的站点浮标，角速度略低于摩天轮，瞄准地标更稳。
    mouseYaw: .0024,
    mousePitch: .002,
    touchYaw: .0036,
    touchPitch: .0032,
    ...options,
  });
}

export function clampAerialPos(pos) {
  pos.y = Math.max(5.5, Math.min(96, pos.y));
  const r = Math.hypot(pos.x, pos.z);
  if (r > 122) {
    const k = 122 / r;
    pos.x *= k; pos.z *= k;
  }
  return pos;
}

export function headingDegrees(yaw) {
  const deg = ((-yaw * 180 / Math.PI) % 360 + 360) % 360;
  return String(Math.round(deg) % 360).padStart(3, '0');
}

// 无人机航拍控制器：支持预设机位平滑切换、自由飞行/无按键鼠标转向、自动环绕和一键航拍明信片导出。
export function createAerial(camera, canvas, renderer, { onExit, onCycleSky, getGain }) {
  const hud = document.querySelector('#hud');
  const overlay = document.createElement('div');
  overlay.className = 'aerial-ui';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="aerial-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="aerial-telemetry glass" aria-live="off">000°　/　23.0 m　·　广场全景</div>
    <div class="aerial-bottom">
      <button type="button" class="glass aerial-return"><kbd>E</kbd> 返航 →</button>
      <div class="aerial-subhint">WASD 飞行 · 空格升 · Shift 降 · 移动鼠标转向 · N 换时段 · P 拍照</div>
    </div>
    <div class="aerial-right">
      <button type="button" class="glass aerial-preset"><kbd>R</kbd> 换机位</button>
      <button type="button" class="glass aerial-snap"><kbd>P</kbd> 拍照</button>
    </div>
    <div class="aerial-flash" aria-hidden="true"></div>`;
  hud.append(overlay);

  const telemetry = overlay.querySelector('.aerial-telemetry');
  const flashEl = overlay.querySelector('.aerial-flash');
  overlay.querySelector('.aerial-return').onclick = () => onExit();
  overlay.querySelector('.aerial-preset').onclick = () => nextPreset();
  overlay.querySelector('.aerial-snap').onclick = () => { pendingSnap = true; };

  let active = false;
  let enabled = false;
  let presetIndex = 0;
  let orbiting = false;
  let orbitAngle = .35;
  let pendingSnap = false;

  const pos = new T.Vector3(14, 23, 52);
  const targetPos = new T.Vector3(14, 23, 52);
  const vel = new T.Vector3();
  let yaw = .26, pitch = -.44;
  let presetYaw = .26, presetPitch = -.44;
  let gliding = false;
  let manual = false;
  let breakTravel = 0;

  const keys = new Set();
  const forward = new T.Vector3(), right = new T.Vector3();

  const look = aerialLook(canvas, {
    getGain,
    onTurn(dx, dy, pointerType) {
      if (orbiting || gliding) {
        if (pointerType === 'mouse') {
          breakTravel += Math.hypot(dx, dy);
          if (breakTravel < AERIAL_BREAK_PX) return false;
        }
        // 切入自由云台时同步当前实际角度，避免从环绕或机位滑行中接管时镜头跳变。
        orbiting = false;
        gliding = false;
        manual = true;
        breakTravel = 0;
        look.syncAngles(yaw, pitch);
      } else {
        manual = true;
      }
      return true;
    },
  });

  function applyPreset(index, instant = false) {
    presetIndex = (index + AERIAL_PRESETS.length) % AERIAL_PRESETS.length;
    const p = AERIAL_PRESETS[presetIndex];
    orbiting = p.orbit;
    manual = false;
    breakTravel = 0;
    look.clearAnchor();
    if (p.orbit) {
      orbitAngle = Math.atan2(pos.x, pos.z);
      gliding = false;
    } else {
      targetPos.set(...p.pos);
      presetYaw = p.yaw;
      presetPitch = p.pitch;
      if (instant) {
        pos.copy(targetPos);
        yaw = presetYaw;
        pitch = presetPitch;
        look.sync(yaw, pitch);
        gliding = false;
      } else {
        gliding = true;
      }
    }
    vel.set(0, 0, 0);
  }

  function nextPreset() {
    applyPreset(presetIndex + 1, false);
  }

  // 把当前 3D 帧合成一张带底部标牌的航拍明信片 PNG 并下载，离线与线上均可直接出片。
  function capturePostcard() {
    const src = renderer.domElement;
    if (!src || !src.width || !src.height) return;
    const out = document.createElement('canvas');
    out.width = src.width;
    out.height = src.height;
    const ctx = out.getContext('2d');
    ctx.drawImage(src, 0, 0);
    // 柔暗角 + 底部铭牌，保留画面通透度
    const grad = ctx.createLinearGradient(0, out.height * .82, 0, out.height);
    grad.addColorStop(0, 'rgba(6,16,32,0)');
    grad.addColorStop(1, 'rgba(6,16,32,0.58)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, out.height * .82, out.width, out.height * .18);
    const pad = Math.max(24, Math.round(out.width * .026));
    const fs = Math.max(16, Math.round(out.width * .014));
    ctx.fillStyle = '#ffe29a';
    ctx.font = `600 ${fs}px "Microsoft YaHei",sans-serif`;
    ctx.fillText('LEVI · 云海列车  SKYBOUND EXPRESS', pad, out.height - pad);
    const skyName = document.querySelector('#sky-name')?.textContent || '云海航拍';
    const meta = `${skyName}  ·  ${headingDegrees(yaw)}°  /  ${pos.y.toFixed(1)} m`;
    ctx.fillStyle = 'rgba(255,255,255,0.86)';
    ctx.textAlign = 'right';
    ctx.fillText(meta, out.width - pad, out.height - pad);

    const link = document.createElement('a');
    link.download = `levi-skybound-aerial-${Date.now().toString().slice(-5)}.png`;
    link.href = out.toDataURL('image/png');
    link.click();

    flashEl.classList.remove('pop');
    void flashEl.offsetWidth;
    flashEl.classList.add('pop');
    const notice = document.querySelector('#notice');
    if (notice) {
      notice.hidden = false;
      notice.textContent = '已保存航拍明信片';
      setTimeout(() => { if (notice.textContent === '已保存航拍明信片') notice.hidden = true; }, 2200);
    }
  }

  function onKeyDown(e) {
    if (!active || !enabled) return;
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const code = e.code;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight'].includes(code)) {
      keys.add(code);
      if (orbiting || gliding) {
        orbiting = false;
        gliding = false;
        breakTravel = 0;
        look.syncAngles(yaw, pitch);
      }
      manual = true;
      if (code === 'Space') e.preventDefault();
      return;
    }
    if (e.repeat) return;
    if (code === 'KeyR') { e.preventDefault(); nextPreset(); }
    else if (code === 'KeyE') { e.preventDefault(); onExit(); }
    else if (code === 'KeyP') { e.preventDefault(); pendingSnap = true; }
    else if (code === 'KeyN' && onCycleSky) { e.preventDefault(); onCycleSky(); }
  }
  function onKeyUp(e) { keys.delete(e.code); }

  function onWheel(e) {
    if (!active || !enabled) return;
    if (orbiting || gliding) {
      orbiting = false;
      gliding = false;
      breakTravel = 0;
      look.syncAngles(yaw, pitch);
    }
    manual = true;
    pos.y += Math.sign(e.deltaY) * 2.4;
    clampAerialPos(pos);
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { keys.clear(); });
  canvas.addEventListener('wheel', onWheel, { passive: true });

  return {
    enable(on) {
      enabled = on;
      if (!on) keys.clear();
      look.enable(active && on);
    },
    show(on) {
      active = on;
      enabled = on;
      overlay.hidden = !on;
      keys.clear();
      look.enable(on);
      if (on) applyPreset(0, true);
    },
    preset: nextPreset,
    get isTopDown() { return active && presetIndex === 3 && !manual; },
    update(dt) {
      if (!active) return;
      if (orbiting) {
        orbitAngle += dt * .14;
        const r = 56;
        pos.set(Math.sin(orbitAngle) * r, 25 + Math.sin(orbitAngle * 2) * 3.5, Math.cos(orbitAngle) * r);
        yaw = orbitAngle;
        pitch = -.39;
        look.syncAngles(yaw, pitch);
      } else if (gliding) {
        const k = 1 - Math.exp(-dt * 5.2);
        pos.lerp(targetPos, k);
        // 切机位时沿最短圆弧插值，避免手动旋转多圈后回卷。
        const dYaw = Math.atan2(Math.sin(presetYaw - yaw), Math.cos(presetYaw - yaw));
        yaw += dYaw * k;
        pitch += (presetPitch - pitch) * k;
        look.syncAngles(yaw, pitch);
        if (pos.distanceToSquared(targetPos) < .04 && Math.abs(dYaw) < .004 && Math.abs(presetPitch - pitch) < .004) {
          yaw = presetYaw;
          pitch = presetPitch;
          look.syncAngles(yaw, pitch);
          gliding = false;
          breakTravel = 0;
        }
      } else {
        const view = look.update(dt, manual);
        yaw = view.yaw;
        pitch = view.pitch;
        const moveF = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
        const moveR = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
        const moveU = (keys.has('Space') ? 1 : 0) - (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 1 : 0);
        forward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
        right.set(Math.cos(yaw), 0, -Math.sin(yaw));
        const speed = 24;
        const goalX = (forward.x * moveF + right.x * moveR) * speed;
        const goalZ = (forward.z * moveF + right.z * moveR) * speed;
        const goalY = moveU * 15;
        const damp = 1 - Math.exp(-dt * 13);
        vel.x += (goalX - vel.x) * damp;
        vel.y += (goalY - vel.y) * damp;
        vel.z += (goalZ - vel.z) * damp;
        pos.addScaledVector(vel, dt);
        clampAerialPos(pos);
      }
      camera.position.copy(pos);
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
      const modeName = manual ? '自由航拍' : AERIAL_PRESETS[presetIndex].name;
      const info = `${headingDegrees(yaw)}° / ${pos.y.toFixed(1)} m · ${modeName}`;
      if(telemetry.textContent!==info)telemetry.textContent=info;
    },
    afterRender() {
      if (pendingSnap) {
        pendingSnap = false;
        capturePostcard();
      }
    },
  };
}
