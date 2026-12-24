// 统一管理 2D/3D 画布渲染倍率，避免 2K/4K/Retina 屏被过低像素上限拉糊，同时防超大屏显存溢出。
export const RESOLUTION_DEFAULTS = {
  desktopMaxDpr: 2.5,
  mobileMaxDpr: 2.5,
  // 4K 原生为 3840×2160 ≈ 8.29M 像素；设为 8.5M 可完整覆盖 4K 原生渲染而不触发降采样。
  desktopMaxPixels: 8_500_000,
  // 旗舰手机高 DPR 屏约为 1170×2532 ≈ 3.0M 像素；设为 4.2M 保留清晰度的同时避免移动端过热。
  mobileMaxPixels: 4_200_000,
};

export function isCoarsePointer() {
  return typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
}

export function computePixelRatio(width, height, options = {}) {
  const w = Math.max(1, Number(width) || 1);
  const h = Math.max(1, Number(height) || 1);
  const coarse = options.coarse ?? isCoarsePointer();
  const dpr = Math.max(1, Number(options.dpr ?? (typeof devicePixelRatio === 'number' ? devicePixelRatio : 1)) || 1);
  const maxDpr = options.maxDpr ?? (coarse ? RESOLUTION_DEFAULTS.mobileMaxDpr : RESOLUTION_DEFAULTS.desktopMaxDpr);
  const maxPixels = options.maxPixels ?? (coarse ? RESOLUTION_DEFAULTS.mobileMaxPixels : RESOLUTION_DEFAULTS.desktopMaxPixels);
  const scale = Math.max(0.5, Math.min(1, Number(options.scale ?? 1) || 1));
  const pixelCap = Math.sqrt(maxPixels / (w * h));
  return Math.max(0.5, Math.min(dpr, maxDpr, pixelCap) * scale);
}

// 温和的自适应渲染倍率控制器：跳过切屏尖峰和首次编译热身期，且下限锁在 0.85，防止画面掉成马赛克。
export function createResolutionScaler(options = {}) {
  const warmupSeconds = options.warmupSeconds ?? 2.5;
  const windowSeconds = options.windowSeconds ?? 1.2;
  const maxSampleDt = options.maxSampleDt ?? 0.25;
  const minScale = options.minScale ?? 0.85;
  const dropFps = options.dropFps ?? 24;
  const recoverFps = options.recoverFps ?? 38;
  const dropWindows = options.dropWindows ?? 3;
  const recoverWindows = options.recoverWindows ?? 2;
  const stepDown = options.stepDown ?? 0.94;
  const stepUp = options.stepUp ?? 0.05;

  let scale = 1;
  let fps = 0;
  let warmup = warmupSeconds;
  let frames = 0;
  let elapsed = 0;
  let lowStreak = 0;
  let highStreak = 0;

  return {
    get scale() { return scale; },
    get fps() { return fps; },
    // 每次重新进入或唤醒场景时重置热身窗口，避免首帧着色器编译抖动触发误降档。
    resetWindow() {
      warmup = warmupSeconds;
      frames = 0;
      elapsed = 0;
      lowStreak = 0;
      highStreak = 0;
    },
    sample(rawDt) {
      // 丢弃切后台、拖动窗口或单次长阻塞帧，不让单帧卡顿污染 FPS 统计。
      if (!Number.isFinite(rawDt) || rawDt <= 0 || rawDt > maxSampleDt) return false;
      if (warmup > 0) {
        warmup -= rawDt;
        return false;
      }
      frames++;
      elapsed += rawDt;
      if (frames < 8 || elapsed < windowSeconds) return false;
      fps = Math.round(frames / elapsed);
      frames = 0;
      elapsed = 0;
      const previous = scale;
      if (fps < dropFps) {
        highStreak = 0;
        if (++lowStreak >= dropWindows) {
          scale = Math.max(minScale, Number((scale * stepDown).toFixed(3)));
          lowStreak = 0;
        }
      } else if (fps >= recoverFps && scale < 1) {
        lowStreak = 0;
        if (++highStreak >= recoverWindows) {
          scale = Math.min(1, Number((scale + stepUp).toFixed(3)));
          highStreak = 0;
        }
      } else {
        lowStreak = 0;
        highStreak = 0;
      }
      return scale !== previous;
    },
  };
}
