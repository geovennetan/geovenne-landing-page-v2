/*
 * 网站集中设定档（/prs-unit-trust 与 /privacy 共用）
 * 只放公开资料，不要在这里写入任何 token、密码或密钥。
 */
window.SITE_CONFIG = {
  // Meta Pixel ID（公开资料，沿用首页现有的 Pixel）
  // 注意：两个页面 <noscript> 里的追踪图片无法读取这里，换 ID 时也要一并修改。
  pixelId: '4512974728960030',

  // WhatsApp 号码（国际格式，不含 + 号）
  whatsappNumber: '60163702666',

  // 预约链接
  bookingUrl: 'https://consult.geovenne.info',

  // PRS 年底区块开关：1 月 1 日后改成 false，区块就会隐藏
  showPrsYearEnd: true,

  // WhatsApp 三选一的预设讯息
  whatsappTopics: {
    fund_basics: '你好 Geovenne，我在网页看到你的资料，想了解基金投资入门。',
    prs_tax: '你好 Geovenne，我在网页看到你的资料，想了解 PRS 退休规划与扣税详情。',
    free_consult: '你好 Geovenne，我在网页看到你的资料，想预约免费咨询服务。'
  }
};

// 在页面绘制前套用开关，避免版面跳动（CLS）
if (!window.SITE_CONFIG.showPrsYearEnd) {
  document.documentElement.setAttribute('data-prs-year-end', 'off');
}
