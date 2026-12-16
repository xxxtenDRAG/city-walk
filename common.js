/* ============================================================
   common.js — 广州城市漫游 · 公共脚本
   作者：A 卢润湘（a-home）。合并进 dev 后冻结，B / C 只引用不覆盖。
   四项功能：导航高亮 / 滚动加深 / 回到顶部 / 移动端汉堡菜单
   接口：.site-header / .nav a / .nav-toggle / .to-top
   ============================================================ */
(function () {
  'use strict';

  // 0. 渐进增强标记：JS 可用时给 html 加 .js，才启用 .reveal 入场动画
  document.documentElement.classList.add('js');

  // 1. 导航高亮：按 location.pathname 给当前项加 .active
  function initNavHighlight() {
    var links = document.querySelectorAll('.nav a');
    if (!links.length) return;

    var page = (location.pathname.split('/').pop() || 'index.html') || 'index.html';
    links.forEach(function (link) {
      var href = (link.getAttribute('href') || '').split('/').pop();
      if (href === page) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // 2. 滚动加深：scrollY > 24 给 .site-header 加 .scrolled
  function initScrollDepth() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var onScroll = function () {
      var y = window.pageYOffset || window.scrollY || 0;
      if (y > 24) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3. 回到顶部：滚动出现 .to-top，点击平滑回顶
  function initBackToTop() {
    var btn = document.querySelector('.to-top');
    if (!btn) return;

    var onScroll = function () {
      var y = window.pageYOffset || window.scrollY || 0;
      if (y > 400) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    onScroll();
  }

  // 4. 移动端汉堡菜单：.nav-toggle 控制 .nav 展开收起
  function initNavToggle() {
    var btn = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      btn.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // 点击导航链接后收起菜单（移动端）
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        btn.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });

    // 视口放大回桌面时复位
    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) {
        nav.classList.remove('is-open');
        btn.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavHighlight();
    initScrollDepth();
    initBackToTop();
    initNavToggle();
  });
})();
