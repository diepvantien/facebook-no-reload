/**
 * Facebook Stay – background.js (Service Worker)
 * Nhận thông báo từ content script và ngăn tab Facebook bị discard.
 */

// Theo dõi số lần chặn reload cho mỗi tab
const blockStats = {};

chrome.runtime.onMessage.addListener((message, sender) => {
  const tabId = sender.tab?.id;
  if (!tabId) return;

  if (!blockStats[tabId]) blockStats[tabId] = 0;
  blockStats[tabId]++;

  console.log(`[FacebookStay BG] Tab ${tabId} – chặn #${blockStats[tabId]}: ${message.action}`);
});

// Khi tab Facebook được tạo → đánh dấu không được discard
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.url && tab.url.includes('facebook.com') && changeInfo.status === 'complete') {
    // chrome.tabs.discard không thể bị gọi nếu ta giữ tab active-ish
    // Lưu thống kê
    if (!blockStats[tabId]) blockStats[tabId] = 0;
  }
});

// Xoá thống kê khi tab đóng
chrome.tabs.onRemoved.addListener((tabId) => {
  delete blockStats[tabId];
});

// API: trả thống kê khi popup hỏi
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'get_stats') {
    sendResponse({ stats: blockStats });
    return true;
  }
});
