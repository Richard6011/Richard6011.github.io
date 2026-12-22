// 统一线宽与视口，按钮保留文字或 aria-label，在无图标字体的离线设备也能读懂。
const paths = {
  aperture:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M14.3 2.3 8.7 12M21.5 8.9H10.5M19.6 18.4 14 8.9M9.7 21.7l5.6-9.7M2.5 15.1h11M4.4 5.6l5.6 9.5',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7',
  back:'M21 12H4m7-7-7 7 7 7',
  swap: 'M3 7h17l-4-4m5 14H4l4 4',
  expand:'M8 3H3v5M16 3h5v5M3 16v5h5m8 0h5v-5',
  shrink:'M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5',
  close:'M5 5l14 14M5 19 19 5', menu:'M3 7h18M3 12h18M3 17h18',
  cube:'m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5M12 12v10M7.5 4.5l9 5',
  gamepad:'M8 5h8q4 0 5 5l1.3 6a2.8 2.8 0 0 1-4.6 2.5L15 16H9l-2.7 2.5A2.8 2.8 0 0 1 1.7 16L3 10q1-5 5-5zm-2 6h4M8 9v4m7-1h.1m2.4-2h.1',
  train:'M4 15V7q0-4 4-4h8q4 0 4 4v8q0 3-3 3H7q-3 0-3-3zM4 11h16M12 3v8M8 18l-3 4m11-4 3 4M8 14.5h.1m7.9 0h.1',
  city:'M2 21h20M4 21V9l5-3v15m0-16 7-3v19m0-11 5 2v9M12 7h1m-1 4h1m-1 4h1',
  map:'m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2Zm6-2v15m8-12v15',
  locate:'M12 2v4m0 12v4M2 12h4m12 0h4M12 5a7 7 0 1 0 .001 0M12 10a2 2 0 1 0 .001 0',
  pin:'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0M12 7a3 3 0 1 0 .01 0',
  play:'M6 4v16l14-8Z', pause:'M8 4v16m8-16v16',
};
export const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
export function drawIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
}
