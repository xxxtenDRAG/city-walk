/* 美食页交互：半星评分 / 表单实时校验 / localStorage 留言。
   本文件不依赖 common.js，公共模块缺失时功能独立可用。 */
(function () {
  'use strict';

  var STORAGE_KEY = 'citywalk-food-messages';
  var memoryFallback = [];
  var storageWorks = true;

  // ---------- 纯函数（供静态/单元测试） ----------
  function rateFromPointer(clientX, rect, step) {
    if (!rect || rect.width <= 0 || typeof clientX !== 'number' || !Number.isFinite(clientX)) return 0;
    var ratio = (clientX - rect.left) / rect.width;
    if (ratio <= 0) return 0;
    if (ratio >= 1) return 5;
    var units = Math.ceil(ratio * (5 / step));
    var value = units * step;
    return Math.min(5, Math.max(0, Math.round(value * 100) / 100));
  }

  function messageFor(input) {
    var v = input.validity;
    if (v.valueMissing) return '此项为必填';
    if (v.typeMismatch) return '请输入有效的邮箱地址';
    // validity.tooShort 仅在真实用户输入时置位；脚本赋值不置 dirty flag，故补一层长度判定
    if (v.tooShort || (input.minLength > 0 && input.value.length > 0 && input.value.length < input.minLength)) {
      return '至少需要 ' + input.minLength + ' 个字符';
    }
    if (v.badInput) return '输入格式不正确';
    return '';
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatTime(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
      ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  // ---------- 存储层（localStorage 不可用时降级到内存） ----------
  function readMessages() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (err) {
      storageWorks = false;
      return memoryFallback.slice();
    }
  }

  function writeMessages(arr) {
    memoryFallback = Array.isArray(arr) ? arr.slice() : [];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryFallback));
      storageWorks = true;
      return true;
    } catch (err) {
      storageWorks = false;
      return false;
    }
  }

  // ---------- 半星评分 ----------
  function initRatings() {
    var ratings = document.querySelectorAll('.rating');
    Array.prototype.forEach.call(ratings, function (rating) {
      var fill = rating.querySelector('.rating-fill');
      var committed = 0;

      function paint(value) {
        if (fill) fill.style.width = (value / 5 * 100) + '%';
        rating.setAttribute('aria-valuenow', String(value));
      }

      rating.addEventListener('mousemove', function (e) {
        paint(rateFromPointer(e.clientX, rating.getBoundingClientRect(), 0.5));
      });

      rating.addEventListener('mouseleave', function () {
        paint(committed);
      });

      rating.addEventListener('click', function (e) {
        var v = rateFromPointer(e.clientX, rating.getBoundingClientRect(), 0.5);
        committed = (v === committed) ? 0 : v;
        rating.setAttribute('data-value', String(committed));
        paint(committed);
      });

      rating.addEventListener('keydown', function (e) {
        var next = committed;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = committed + 0.5;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = committed - 0.5;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = 5;
        else return;
        e.preventDefault();
        committed = Math.min(5, Math.max(0, next));
        rating.setAttribute('data-value', String(committed));
        paint(committed);
      });

      paint(0);
    });
  }

  // ---------- 表单实时校验 ----------
  function initForm() {
    var form = document.getElementById('message-form');
    if (!form) return;

    var fieldIds = ['msg-name', 'msg-email', 'msg-text'];

    function updateField(id) {
      var input = document.getElementById(id);
      if (!input) return true;
      var errorId = id.replace('msg-', '') + '-error';
      var errorEl = document.getElementById(errorId);
      var msg = messageFor(input);
      var wrap = input.closest ? input.closest('.field') : null;

      if (errorEl) errorEl.textContent = msg;
      if (wrap) {
        wrap.classList.toggle('is-invalid', !!msg);
        wrap.classList.toggle('is-valid', !msg && input.value.length > 0);
      }
      return !msg;
    }

    // 提交成功后清空表单：只清提示与红/绿边，不再跑校验（否则空值会被判成“此项为必填”）
    function clearField(id) {
      var el = document.getElementById(id);
      var wrap = el && el.closest ? el.closest('.field') : null;
      var errorEl = document.getElementById(id.replace('msg-', '') + '-error');
      if (errorEl) errorEl.textContent = '';
      if (wrap) wrap.classList.remove('is-invalid', 'is-valid');
    }

    fieldIds.forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.addEventListener('input', function () { updateField(id); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allValid = fieldIds.map(updateField).every(Boolean);
      if (!allValid) return;

      var nameEl = document.getElementById('msg-name');
      var emailEl = document.getElementById('msg-email');
      var textEl = document.getElementById('msg-text');
      if (!nameEl || !emailEl || !textEl) return;

      var entry = {
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        text: textEl.value.trim(),
        time: Date.now()
      };
      // 二次校验：即使脚本被绕过也不写入空内容
      if (!entry.name || !entry.email || !entry.text) return;

      var messages = readMessages();
      messages.push(entry);
      writeMessages(messages.slice(-20));
      renderMessages();
      form.reset();
      fieldIds.forEach(clearField);
    });
  }

  // ---------- 留言渲染（textContent 防注入） ----------
  function renderMessages() {
    var list = document.getElementById('message-list');
    if (!list) return;
    list.textContent = '';

    var messages = readMessages().slice(-20).reverse();
    if (!messages.length) {
      var empty = document.createElement('li');
      empty.className = 'message-list__empty';
      empty.textContent = '还没有留言，来留下第一条吧。';
      var emptyTip = document.createElement('span');
      emptyTip.className = 'message-list__empty-tip';
      emptyTip.textContent = '你写下的第一口广州味道，会留在这里。';
      empty.appendChild(emptyTip);
      list.appendChild(empty);
      return;
    }

    messages.forEach(function (m) {
      var li = document.createElement('li');
      var meta = document.createElement('span');
      meta.className = 'message-list__meta';
      meta.textContent = String(m.name || '匿名') + ' · ' + String(m.email || '') +
        ' · ' + formatTime(m.time);
      var body = document.createElement('div');
      body.textContent = String(m.text || '');
      li.appendChild(meta);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  // ---------- 回到顶部（本地实现，不依赖 common.js） ----------
  function initToTop() {
    if (!document.querySelector) return;
    var btn = document.querySelector('.food-totop');
    if (!btn) return;

    var reduce = false;
    try {
      reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      reduce = false;
    }

    function goTop() {
      if (!reduce) {
        try {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        } catch (e) {
          // 老浏览器不支持 options 形式，降级为立即跳转
        }
      }
      window.scrollTo(0, 0);
    }

    function sync() {
      var y = typeof window.pageYOffset === 'number' ? window.pageYOffset : window.scrollY || 0;
      btn.classList.toggle('is-visible', y > 240);
    }

    btn.addEventListener('click', goTop);
    if (window.addEventListener) {
      window.addEventListener('scroll', sync, { passive: true });
    }
    sync();
  }

  function boot() {
    initRatings();
    initForm();
    renderMessages();
    initToTop();
  }

  // 测试钩子：仅在受控测试中读取，不改变页面行为
  window.__foodTestHooks = {
    rateFromPointer: rateFromPointer,
    messageFor: messageFor,
    formatTime: formatTime,
    readMessages: readMessages,
    writeMessages: writeMessages,
    renderMessages: renderMessages,
    storageKey: STORAGE_KEY,
    storageWorks: function () { return storageWorks; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
