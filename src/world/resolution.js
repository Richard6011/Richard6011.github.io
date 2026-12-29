// 按设备端分离清晰度与帧率策略：桌面端优先原生高清，移动端控制像素填充量以保证流畅稳帧。
export const RESOLUTION_DEFAULTS = {
  desktopMaxDpr: 2.5,
  // 移动端屏幕物理尺寸小、像素密度高，3D 实时渲染 1.5× 兼顾清晰与帧率，避免 GPU 过载掉帧。
  mobileMaxDpr: 1.5,
  // 静态/低频 2D 画布（如首屏背景天幕、小地图）只在尺寸或时段变化时重绘，移动端可用 2× 保持锐利。
  mobile2dMaxDpr: 2,
  // 4K 原生为 3840×2160 ≈ 8.29M 像素；桌面端设 8.5M 可完整覆盖 4K 原生渲染。
  desktopMaxPixels: 8_500_000,
  // 移动端 3D 渲染控制在约 115 万像素内，比 2.5× 减少 60%+ 片段着色压力。
  mobileMaxPixels: 1_150_000,
  mobile2dMaxPixels: 2_600_000,
};

export function isCoarsePointer() {
  return typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
}

export function textureAnisotropy(coarse = isCoarsePointer()) {
  return coarse ? 4 : 8;
}

export function computePixelRatio(width, height, options = {}) {
  const w = Math.max(1, Number(width) || 1);
  const h = Math.max(1, Number(height) || 1);
  const coarse = options.coarse ?? isCoarsePointer();
  const is2d = options.mode === '2d';
  const dpr = Math.max(1, Number(options.dpr ?? (typeof devicePixelRatio === 'number' ? devicePixelRatio : 1)) || 1);
  const maxDpr = options.maxDpr ?? (
    coarse
      ? (is2d ? RESOLUTION_DEFAULTS.mobile2dMaxDpr : RESOLUTION_DEFAULTS.mobileMaxDpr)
      : RESOLUTION_DEFAULTS.desktopMaxDpr
  );
  const maxPixels = options.maxPixels ?? (
    coarse
      ? (is2d ? RESOLUTION_DEFAULTS.mobile2dMaxPixels : RESOLUTION_DEFAULTS.mobileMaxPixels)
      : RESOLUTION_DEFAULTS.desktopMaxPixels
  );
  const scale = Math.max(0.5, Math.min(1, Number(options.scale ?? 1) || 1));
  const pixelCap = Math.sqrt(maxPixels / (w * h));
  return Math.max(0.5, Math.min(dpr, maxDpr, pixelCap) * scale);
}

// 三种场景共用渲染器。单独调用 setPixelRatio 和 setSize 会连续重分配两次缓冲区，
// 所以只在尺寸或倍率真的变化时一次更新，切镜头只需刷新相机投影。
export function resizeBuffer(renderer,w,h,scale=1){
  const ratio=computePixelRatio(w,h,{scale});
  const canvas=renderer.domElement;
  if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
    renderer.setDrawingBufferSize(w,h,ratio);
  }
}

// 自适应渲染倍率控制器：桌面端极保守（最低 0.85），移动端允许适度下探到 0.72 以优先守住流畅帧率。
export function createResolutionScaler(options = {}) {
  const coarse = options.coarse ?? isCoarsePointer();
  // 热身后连测两个窗口才降档，约 3.4 秒内响应持续掉帧。升档门槛留足余量，避免反复重分配。
  const warmupSeconds = options.warmupSeconds ?? 1;
  const windowSeconds = options.windowSeconds ?? 1.2;
  const maxSampleDt = options.maxSampleDt ?? 0.25;
  const minScale = options.minScale ?? (coarse ? 0.72 : 0.85);
  const dropFps = options.dropFps ?? 36;
  const recoverFps = options.recoverFps ?? 54;
  const dropWindows = options.dropWindows ?? 2;
  const recoverWindows = options.recoverWindows ?? 2;
  const stepDown = options.stepDown ?? (coarse ? 0.9 : 0.94);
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
