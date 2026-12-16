/* ============================================================
   index.js — 广州城市漫游 · 首页交互
   作者：A 卢润湘（a-home）
   功能：轮播（3 秒自动 + 箭头 + 圆点 + 悬停暂停）
         数字递增（进视口从 0 递增，easeOutCubic）
         滚动渐入（IntersectionObserver 驱动 .reveal → .visible）
   说明：公共导航逻辑在 common.js，本文件不重复实现。
   ============================================================ */
(function () {
  'use strict';

  // ---------- 轮播 ----------
  function initCarousel() {
    var root = document.getElementById('home-carousel');
    var track = document.getElementById('carousel-track');
    var dotsBox = document.getElementById('carousel-dots');
    if (!root || !track || !dotsBox) return;

    var slides = track.querySelectorAll('.carousel__slide');
    if (!slides.length) return;

    var prevBtn = root.querySelector('.carousel__btn--prev');
    var nextBtn = root.querySelector('.carousel__btn--next');
    var current = 0;
    var timer = null;
    var INTERVAL = 3000;

    // 生成圆点
    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel__dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', '第 ' + (i + 1) + ' 张');
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', function () { goTo(i); });
      dotsBox.appendChild(dot);
    });
    var dots = dotsBox.querySelectorAll('.carousel__dot');

    function render() {
      track.style.transform = 'translateX(' + (-current * 100) + '%)';
      dots.forEach(function (dot, i) {
        var active = i === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      render();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function start() {
      if (timer) return;
      timer = setInterval(next, INTERVAL);
    }

    function stop() {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
    }

    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { start(); }
    });

    render();
    start();
  }

  // ---------- 数字递增 ----------
  function initCounters() {
    var nums = document.querySelectorAll('.stat-card__num');
    if (!nums.length) return;

    var DURATION = 1800;

    function animate(el) {
      var target = parseInt(el.getAttribute('data-target'), 10) || 0;
      var startAt = performance.now();

      function frame(now) {
        var progress = Math.min((now - startAt) / DURATION, 1);
        var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = Math.floor(target * eased).toLocaleString('zh-CN');
        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          el.textContent = target.toLocaleString('zh-CN');
        }
      }

      requestAnimationFrame(frame);
    }

    if (!('IntersectionObserver' in window)) {
      nums.forEach(animate);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    nums.forEach(function (el) { observer.observe(el); });
  }

  // ---------- 滚动渐入 ----------
  function initReveal() {
    // Hero 元素在首屏，无需等待滚动
    var heroItems = document.querySelectorAll('.hero .reveal');
    heroItems.forEach(function (el, i) {
      setTimeout(function () { el.classList.add('visible'); }, 120 + i * 130);
    });

    var items = document.querySelectorAll('.home-section .reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCarousel();
    initCounters();
    initReveal();
  });
})();
