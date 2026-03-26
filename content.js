/**
 * Facebook Stay – content.js  v4.0
 * Chiến lược: GIẢ LẬP HOẠT ĐỘNG người dùng khi tab bị ẩn.
 * → Facebook nghĩ bạn vẫn đang ngồi lướt → không reload.
 *
 * Cơ chế:
 *  - Khi tab bị ẩn: bắt đầu vòng lặp giả scroll ±20px mỗi 30 giây
 *  - Đồng thời dispatch mousemove / pointermove giả để reset idle timer
 *  - Khi tab visible lại: dừng vòng lặp, khôi phục scroll về đúng vị trí
 */

(function () {
  'use strict';

  /* ─── Config ─────────────────────────────────────────────── */
  const INTERVAL_MS   = 28_000;   // 28s (nhỏ hơn 30s để luôn trong ngưỡng)
  const SCROLL_DELTA  = 20;       // px mỗi lần giả scroll
  const DEBUG         = false;    // bật true để xem log chi tiết

  /* ─── State ──────────────────────────────────────────────── */
  let timer        = null;
  let savedScrollY = 0;
  let scrollDir    = 1;   // +1 = xuống, -1 = lên (xen kẽ mỗi lần)
  let active       = false;

  /* ─── Helpers ────────────────────────────────────────────── */
  function log(...args) {
    if (DEBUG) console.log('[FacebookStay]', ...args);
  }

  /* ─── Giả lập hoạt động ──────────────────────────────────── */
  function simulateActivity() {
    // 1. Scroll nhẹ (xen kẽ lên/xuống)
    const currentY = window.scrollY;
    const targetY  = Math.max(0, currentY + SCROLL_DELTA * scrollDir);
    window.scrollTo({ top: targetY, behavior: 'instant' });
    scrollDir = -scrollDir;  // đổi chiều lần sau

    // 2. mousemove giả ở vị trí trung tâm viewport
    const cx = window.innerWidth  / 2 + (Math.random() * 10 - 5);
    const cy = window.innerHeight / 2 + (Math.random() * 10 - 5);

    for (const type of ['mousemove', 'pointermove']) {
      try {
        document.dispatchEvent(new MouseEvent(type, {
          bubbles: true, cancelable: true,
          clientX: cx, clientY: cy,
          screenX: cx, screenY: cy,
          movementX: Math.random() * 4 - 2,
          movementY: Math.random() * 4 - 2,
        }));
      } catch (_) {}
    }

    // 3. focus event giả trên window (reset idle detector)
    try {
      window.dispatchEvent(new FocusEvent('focus',  { bubbles: false }));
      window.dispatchEvent(new Event('pageshow',    { bubbles: false }));
    } catch (_) {}

    log(`Simulated activity | scrollY: ${window.scrollY}`);
  }

  /* ─── Bắt đầu / dừng vòng lặp ───────────────────────────── */
  function startLoop() {
    if (active) return;
    active = true;
    savedScrollY = window.scrollY;  // lưu vị trí trước khi bắt đầu
    log('▶ Start activity loop (tab hidden)');

    // Chạy ngay lần đầu sau 2s (để trang đã render xong)
    timer = setTimeout(function tick() {
      if (!active) return;
      simulateActivity();
      timer = setTimeout(tick, INTERVAL_MS);
    }, 2_000);
  }

  function stopLoop() {
    if (!active) return;
    active = false;
    clearTimeout(timer);
    timer = null;
    log('⏹ Stop activity loop (tab visible)');

    // Phục hồi scroll về đúng vị trí lúc rời tab
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    });
  }

  /* ─── Lắng nghe tab visibility ───────────────────────────── */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      startLoop();
    } else {
      stopLoop();
    }
  });

  // Xử lý trường hợp extension load khi tab đang hidden
  if (document.hidden) startLoop();

  /* ─── Log khởi động ──────────────────────────────────────── */
  console.log(
    '%c[FacebookStay v4.0]%c ✅ Chế độ giả lập hoạt động – scroll ±20px mỗi 28s khi bạn rời tab',
    'color:#1877F2;font-weight:bold',
    'color:#22c55e;font-weight:bold'
  );

})();
