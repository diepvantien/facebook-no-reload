(async () => {
  const pill    = document.getElementById('status-pill');
  const dot     = document.getElementById('status-dot');
  const statusT = document.getElementById('status-text');
  const nextEl  = document.getElementById('next-tick');

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab?.url?.includes('facebook.com')) {
    statusT.textContent = 'Không phải trang Facebook';
    nextEl.textContent = 'N/A';
    return;
  }

  if (tab.active) {
    // Tab đang active → loop không chạy
    pill.className = 'pill inactive';
    statusT.textContent = 'Tab đang hoạt động bình thường';
    nextEl.textContent = '—';
  } else {
    // Tab bị ẩn → loop đang chạy
    pill.className = 'pill active';
    dot.className  = 'dot green';
    statusT.textContent = 'Đang giả lập hoạt động ✓';
    nextEl.textContent  = '< 28s';
  }
})();
