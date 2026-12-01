/*
 * /prs-unit-trust 与 /privacy 共用的互动脚本
 * - WhatsApp 三选一选择框（手机版为 bottom sheet）
 * - Meta Pixel：Contact（点选选项时）与 Schedule（点预约时）
 * JS 失败时，所有按钮仍是普通链接：WhatsApp → https://wa.me/<号码>（不带讯息），预约 → 预约网址。
 * 本页不载入首页的 script.js，避免重复触发 Contact。
 */
(() => {
  const cfg = window.SITE_CONFIG || {};
  const number = cfg.whatsappNumber || '60163702666';
  const topics = cfg.whatsappTopics || {};

  const waUrl = (key) => {
    const message = topics[key];
    return message
      ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
      : `https://wa.me/${number}`;
  };

  // 只传送固定的事件参数，不传送任何个人资料
  const track = (event, params) => {
    if (typeof window.fbq !== 'function') return;
    try {
      window.fbq('track', event, params);
    } catch {
      // 追踪失败也不影响链接
    }
  };

  const trackContact = (key) => track('Contact', { content_name: key, content_category: 'whatsapp' });

  // 预约按钮
  document.querySelectorAll('a[data-booking]').forEach((link) => {
    if (cfg.bookingUrl) link.href = cfg.bookingUrl;
    link.addEventListener('click', () => track('Schedule', { content_name: 'consult_booking' }));
  });

  // 不弹选择框、直接打开 WhatsApp 的按钮（第 ③ 区块）
  document.querySelectorAll('a[data-wa-direct]').forEach((link) => {
    const key = link.dataset.waDirect;
    link.href = waUrl(key);
    link.addEventListener('click', () => trackContact(key));
  });

  // WhatsApp 三选一
  const dialog = document.getElementById('wa-chooser');
  if (!dialog || typeof dialog.showModal !== 'function') return; // 不支持时保留普通链接

  let opener = null;

  dialog.querySelectorAll('a[data-wa-topic]').forEach((link) => {
    const key = link.dataset.waTopic;
    link.href = waUrl(key);
    link.addEventListener('click', () => {
      trackContact(key);
      dialog.close();
    });
  });

  dialog.querySelectorAll('[data-wa-close]').forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });

  // 点背景关闭
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // 关闭后焦点回到原来的按钮（Esc 由原生 dialog 处理）
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('sheet-open');
    if (opener) opener.focus();
    opener = null;
  });

  document.querySelectorAll('a[data-wa-chooser]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      opener = button;
      document.documentElement.classList.add('sheet-open');
      dialog.showModal();
      const first = dialog.querySelector('a[data-wa-topic]');
      if (first) first.focus();
    });
  });
})();
