import * as T from 'three';

// 四个电影级航拍机位：广场全景、摩天轮与列车、自动环绕巡航、天际俯瞰。
export const AERIAL_PRESETS = [
  { name: '广场全景', pos: [14, 23, 52], yaw: .26, pitch: -.44, orbit: false },
  { name: '摩天轮与列车', pos: [48, 15.5, -14], yaw: .72, pitch: -.18, orbit: false },
  { name: '云海环绕', pos: [0, 26, 58], yaw: 0, pitch: -.39, orbit: true },
  { name: '天际俯瞰', pos: [0, 92, 18], yaw: 0, pitch: -1.36, orbit: false },
];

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

// 无人机航拍控制器：支持预设机位平滑切换、自由飞行/云台拖拽、自动环绕和一键航拍明信片导出。
export function createAerial(camera, canvas, renderer, { onExit, onCycleSky }) {
  const hud = document.querySelector('#hud');
  const overlay = document.createElement('div');
  overlay.className = 'aerial-ui';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="aerial-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="aerial-telemetry glass" aria-live="off">000°　/　23.0 m　·　广场全景</div>
    <div class="aerial-bottom">
      <button type="button" class="glass aerial-return"><kbd>E</kbd> 返航 →</button>
      <div class="aerial-subhint">WASD 飞行 · 空格升 · Shift 降 · 拖动转向 · N 换时段 · P 拍照</div>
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
  let presetIndex = 0;
  let orbiting = false;
  let orbitAngle = .35;
  let pendingSnap = false;

  const pos = new T.Vector3(14, 23, 52);
  const targetPos = new T.Vector3(14, 23, 52);
  const vel = new T.Vector3();
  let yaw = .26, pitch = -.44;
  let targetYaw = .26, targetPitch = -.44;
  let gliding = false;
  let manual = false;

  const keys = new Set();
  let dragging = false, pointerId = null, lastX = 0, lastY = 0;
  const forward = new T.Vector3(), right = new T.Vector3();

  function applyPreset(index, instant = false) {
    presetIndex = (index + AERIAL_PRESETS.length) % AERIAL_PRESETS.length;
    const p = AERIAL_PRESETS[presetIndex];
    orbiting = p.orbit;
    manual = false;
    if (p.orbit) {
      orbitAngle = Math.atan2(pos.x, pos.z);
      gliding = false;
    } else {
      targetPos.set(...p.pos);
      targetYaw = p.yaw;
      targetPitch = p.pitch;
      if (instant) {
        pos.copy(targetPos);
        yaw = targetYaw;
        pitch = targetPitch;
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
    if (!active) return;
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const code = e.code;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight'].includes(code)) {
      keys.add(code);
      orbiting = false;
      gliding = false;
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

  function onPointerDown(e) {
    if (!active || e.button > 0) return;
    if (e.target.closest('button')) return;
    dragging = true;
    pointerId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    orbiting = false;
    gliding = false;
    manual = true;
    canvas.setPointerCapture?.(pointerId);
  }
  function onPointerMove(e) {
    if (!active || !dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    yaw -= dx * .0036;
    pitch = Math.max(-1.46, Math.min(.55, pitch - dy * .0032));
  }
  function onPointerUp(e) {
    if (e.pointerId === pointerId) {
      dragging = false;
      pointerId = null;
    }
  }
  function onWheel(e) {
    if (!active) return;
    orbiting = false;
    gliding = false;
    manual = true;
    pos.y += Math.sign(e.deltaY) * 2.4;
    clampAerialPos(pos);
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { keys.clear(); dragging = false; });
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: true });

  return {
    show(on) {
      active = on;
      overlay.hidden = !on;
      keys.clear();
      dragging = false;
      if (on) applyPreset(0, true);
    },
    preset: nextPreset,
    get isTopDown() { return active && presetIndex === 3 && !dragging; },
    update(dt) {
      if (!active) return;
      if (orbiting) {
        orbitAngle += dt * .14;
        const r = 56;
        pos.set(Math.sin(orbitAngle) * r, 25 + Math.sin(orbitAngle * 2) * 3.5, Math.cos(orbitAngle) * r);
        yaw = orbitAngle;
        pitch = -.39;
      } else if (gliding) {
        const k = 1 - Math.exp(-dt * 5.2);
        pos.lerp(targetPos, k);
        yaw += (targetYaw - yaw) * k;
        pitch += (targetPitch - pitch) * k;
        if (pos.distanceToSquared(targetPos) < .04 && Math.abs(yaw - targetYaw) < .004) {
          gliding = false;
        }
      } else {
        const moveF = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
        const moveR = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
        const moveU = (keys.has('Space') ? 1 : 0) - (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 1 : 0);
        forward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
        right.set(Math.cos(yaw), 0, -Math.sin(yaw));
        const speed = 24;
        const goalX = (forward.x * moveF + right.x * moveR) * speed;
        const goalZ = (forward.z * moveF + right.z * moveR) * speed;
        const goalY = moveU * 15;
        const damp = 1 - Math.exp(-dt * 7.5);
        vel.x += (goalX - vel.x) * damp;
        vel.y += (goalY - vel.y) * damp;
        vel.z += (goalZ - vel.z) * damp;
        pos.addScaledVector(vel, dt);
        clampAerialPos(pos);
      }
      camera.position.copy(pos);
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
      const modeName = manual ? '自由航拍' : AERIAL_PRESETS[presetIndex].name;
      telemetry.textContent = `${headingDegrees(yaw)}° / ${pos.y.toFixed(1)} m · ${modeName}`;
    },
    afterRender() {
      if (pendingSnap) {
        pendingSnap = false;
        capturePostcard();
      }
    },
  };
}
