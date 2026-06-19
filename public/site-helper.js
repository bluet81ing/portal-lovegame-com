// public/site-helper.js

(function () {
  'use strict';

  // 配置数据：站点信息与关键词
  const siteConfig = {
    portalUrl: 'https://portal-lovegame.com',
    keyword: '爱游戏',
    defaultLang: 'zh-CN',
    hintVisible: true,
  };

  // 提示卡片内容模板
  const cardContent = {
    title: '欢迎来到 ' + siteConfig.portalUrl,
    description: '这是一个探索' + siteConfig.keyword + '的互动平台，提供丰富的游戏体验与社区分享。',
    buttonText: '了解详情',
  };

  // 关键词徽章列表
  const badgeList = [
    { label: siteConfig.keyword, color: '#4CAF50' },
    { label: '休闲娱乐', color: '#2196F3' },
    { label: '多人联机', color: '#FF9800' },
    { label: '每日挑战', color: '#9C27B0' },
  ];

  // 访问说明文本
  const accessInfo = {
    heading: '访问提示',
    steps: [
      '请使用最新版浏览器访问以获得最佳体验。',
      '部分功能需要启用 JavaScript。',
      '如遇到加载问题，请尝试刷新页面或清理缓存。',
      '社区功能需要注册账号后使用。',
    ],
  };

  // 创建提示卡片 DOM 元素
  function createPromptCard() {
    const card = document.createElement('div');
    card.className = 'site-helper-card';
    card.style.cssText =
      'position:fixed;top:20px;right:20px;background:#fff;border:1px solid #ddd;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,0.1);padding:20px;max-width:320px;z-index:9999;font-family:sans-serif;';

    const titleEl = document.createElement('h3');
    titleEl.textContent = cardContent.title;
    titleEl.style.margin = '0 0 8px';
    titleEl.style.color = '#333';

    const descEl = document.createElement('p');
    descEl.textContent = cardContent.description;
    descEl.style.margin = '0 0 12px';
    descEl.style.color = '#555';
    descEl.style.fontSize = '14px';

    const btn = document.createElement('button');
    btn.textContent = cardContent.buttonText;
    btn.style.cssText =
      'padding:8px 16px;background:#4CAF50;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;';

    btn.addEventListener('click', function () {
      window.open(siteConfig.portalUrl, '_blank');
    });

    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(btn);
    return card;
  }

  // 创建关键词徽章容器
  function createBadgeContainer() {
    const container = document.createElement('div');
    container.className = 'site-helper-badges';
    container.style.cssText =
      'position:fixed;bottom:20px;left:20px;display:flex;flex-wrap:wrap;gap:8px;z-index:9999;';

    badgeList.forEach(function (badge) {
      const span = document.createElement('span');
      span.textContent = badge.label;
      span.style.cssText =
        'display:inline-block;padding:4px 12px;border-radius:20px;font-size:12px;color:#fff;background:' +
        badge.color +
        ';box-shadow:0 2px 4px rgba(0,0,0,0.2);';
      container.appendChild(span);
    });

    return container;
  }

  // 创建访问说明浮层
  function createAccessInfoPanel() {
    const panel = document.createElement('div');
    panel.className = 'site-helper-access';
    panel.style.cssText =
      'position:fixed;bottom:20px;right:20px;background:#f9f9f9;border:1px solid #ccc;border-radius:10px;padding:16px;max-width:260px;z-index:9999;font-family:sans-serif;';

    const headingEl = document.createElement('h4');
    headingEl.textContent = accessInfo.heading;
    headingEl.style.margin = '0 0 10px';
    headingEl.style.color = '#333';

    const list = document.createElement('ul');
    list.style.margin = '0';
    list.style.padding = '0 0 0 18px';

    accessInfo.steps.forEach(function (step) {
      const li = document.createElement('li');
      li.textContent = step;
      li.style.marginBottom = '6px';
      li.style.fontSize = '13px';
      li.style.color = '#555';
      list.appendChild(li);
    });

    panel.appendChild(headingEl);
    panel.appendChild(list);
    return panel;
  }

  // 在页面加载完成后初始化
  function init() {
    if (!siteConfig.hintVisible) return;

    // 避免重复注入
    if (document.querySelector('.site-helper-card')) return;

    document.body.appendChild(createPromptCard());
    document.body.appendChild(createBadgeContainer());
    document.body.appendChild(createAccessInfoPanel());
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();