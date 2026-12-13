/* 景点页交互：Tab 筛选（防抖） / 详情模态框（焦点陷阱） / 加载更多。
   本文件不依赖 common.js，公共模块缺失时功能独立可用。 */
(function () {
  'use strict';

  // ---------- 景点数据 ----------
  var SPOTS = [
    {
      id: 'canton-tower',
      name: '广州塔',
      category: 'landmark',
      categoryLabel: '地标',
      image: 'assets/b-canton-tower.jpg',
      tagline: '小蛮腰的天际线名片',
      desc: '高 600 米的广州塔是城市地标，昵称"小蛮腰"。登塔可俯瞰珠江两岸，入夜后灯光变幻，与花城广场交相辉映，是广州最具辨识度的现代建筑。',
      location: '海珠区阅江西路 222 号',
      time: '建议游览 1.5–2 小时',
      lng: 113.3245,
      lat: 23.1066
    },
    {
      id: 'shamian',
      name: '沙面',
      category: 'oldstreet',
      categoryLabel: '老街',
      image: 'assets/b-shamian.jpg',
      tagline: '欧陆风情的江心小岛',
      desc: '沙面曾是近代广州的租界区，岛上保留着 150 多栋欧式建筑。榕树成荫、街道宁静，漫步其间仿佛穿越到百年前的通商口岸，是摄影与发呆的好去处。',
      location: '荔湾区沙面大街',
      time: '建议游览 1.5–2 小时',
      lng: 113.2381,
      lat: 23.1085
    },
    {
      id: 'yongqingfang',
      name: '永庆坊',
      category: 'oldstreet',
      categoryLabel: '老街',
      image: 'assets/b-yongqingfang.jpg',
      tagline: '老西关的新与旧',
      desc: '永庆坊是恩宁路旧城更新的代表，骑楼街巷保留着岭南建筑肌理，又融入了文创、展览与非遗体验。粤剧艺术博物馆就在旁边，可一路串联。',
      location: '荔湾区恩宁路 94 号',
      time: '建议游览 2–3 小时',
      lng: 113.2356,
      lat: 23.1242
    },
    {
      id: 'chen-clan-academy',
      name: '陈家祠',
      category: 'culture',
      categoryLabel: '人文',
      image: 'assets/b-chen-clan-academy.jpg',
      tagline: '岭南建筑艺术的集大成',
      desc: '陈家祠是广东现存规模最大、装饰最精美的传统宗祠建筑。砖雕、木雕、石雕、陶塑、灰塑、铜铁铸、彩绘，"七绝"工艺遍布屋顶与廊檐，令人目不暇接。',
      location: '荔湾区中山七路恩龙里 34 号',
      time: '建议游览 1.5 小时',
      lng: 113.2447,
      lat: 23.1298
    },
    {
      id: 'yuexiu-park',
      name: '越秀公园',
      category: 'garden',
      categoryLabel: '园林',
      image: 'assets/b-yuexiu-park.jpg',
      tagline: '五羊石像与古城墙',
      desc: '越秀公园是广州最大的综合性公园，五羊石雕是城市象征。园内镇海楼、古城墙、中山纪念碑错落分布，登上越秀山顶可俯瞰老城天际线。',
      location: '越秀区解放北路 988 号',
      time: '建议游览 2 小时',
      lng: 113.2648,
      lat: 23.1412
    },
    {
      id: 'baiyun-mountain',
      name: '白云山',
      category: 'garden',
      categoryLabel: '园林',
      image: 'assets/b-baiyun-mountain.jpg',
      tagline: '羊城第一秀，云海日出',
      desc: '白云山素有"羊城第一秀"之称，由 30 多座山峰组成。摩星岭是主峰，明珠楼、云台花园各有特色。清晨登山看云海日出，是老广州人最爱的日常。',
      location: '白云区广园中路 801 号',
      time: '建议游览 3–4 小时',
      lng: 113.3007,
      lat: 23.1806
    },
    {
      id: 'lizhiwan',
      name: '荔枝湾涌',
      category: 'oldstreet',
      categoryLabel: '老街',
      image: 'assets/b-lizhiwan.jpg',
      tagline: '一湾溪水绿，两岸荔枝红',
      desc: '荔枝湾涌是西关水乡的代表，沿岸骑楼与粤剧戏台相映成趣。乘花艇游涌、听一曲粤剧，再到泮溪酒家尝点心，是最地道的广州慢生活体验。',
      location: '荔湾区龙津西路',
      time: '建议游览 1.5 小时',
      lng: 113.2393,
      lat: 23.1295
    },
    {
      id: 'dongshankou',
      name: '东山口',
      category: 'oldstreet',
      categoryLabel: '老街',
      image: 'assets/b-dongshankou.jpg',
      tagline: '洋楼红砖里的民国记忆',
      desc: '东山口一带保留着数百栋民国时期的洋楼别墅，红砖、拱廊、阳台充满南洋风情。逵园、春园、隅园等"东山五大侨园"散落街巷，如今多已变身为咖啡馆与文创空间。',
      location: '越秀区东山口',
      time: '建议游览 2 小时',
      lng: 113.2859,
      lat: 23.1301
    },
    {
      id: 'yuyin-garden',
      name: '余荫山房',
      category: 'garden',
      categoryLabel: '园林',
      image: 'assets/b-yuyin-garden.jpg',
      tagline: '岭南四大名园之精巧',
      desc: '余荫山房是清代举人邬彬的私家花园，与顺德清晖园、佛山梁园、东莞可园并称岭南四大名园。亭台楼阁藏于方寸之间，深柳堂、临池别馆处处皆景。',
      location: '番禺区南村镇北大街',
      time: '建议游览 1–1.5 小时',
      lng: 113.3658,
      lat: 23.0173
    },
    {
      id: 'nanyue-king',
      name: '南越王博物院',
      category: 'culture',
      categoryLabel: '人文',
      image: 'assets/b-nanyue-king.jpg',
      tagline: '两千年前的岭南王国',
      desc: '南越王博物院由王墓展区和王宫展区组成，展示了两千多年前南越国的历史与文化。丝缕玉衣、文帝行玺金印、波斯银盒等文物，讲述着海上丝绸之路最早的故事。',
      location: '越秀区解放北路 867 号',
      time: '建议游览 2 小时',
      lng: 113.2624,
      lat: 23.1449
    }
  ];

  var CATEGORY_LABELS = {
    all: '全部',
    landmark: '地标',
    oldstreet: '老街',
    garden: '园林',
    culture: '人文'
  };

  var INITIAL_COUNT = 6;   // 初始显示数量
  var LOAD_STEP = 2;       // 每次加载追加数量
  var DEBOUNCE_MS = 200;   // Tab 切换防抖

  var state = {
    category: 'all',
    visibleCount: INITIAL_COUNT
  };

  var lastFocusedCard = null;   // 记录打开模态框前聚焦的卡片
  var reduceMotion = false;

  // ---------- 工具函数 ----------
  function debounce(fn, delay) {
    var timer = null;
    return function () {
      var context = this;
      var args = arguments;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(context, args);
        timer = null;
      }, delay);
    };
  }

  // ---------- 卡片渲染 ----------
  function createCard(spot, index) {
    var card = document.createElement('article');
    card.className = 'spot-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('data-id', spot.id);
    card.setAttribute('data-category', spot.category);
    card.setAttribute('aria-label', spot.name + '，点击查看详情');

    var visual = document.createElement('div');
    visual.className = 'spot-card__visual spot-card__visual--' + spot.category;

    var img = document.createElement('img');
    img.src = spot.image;
    img.alt = spot.name;
    img.loading = 'lazy';
    visual.appendChild(img);

    var tag = document.createElement('span');
    tag.className = 'spot-card__tag';
    tag.textContent = spot.categoryLabel;
    visual.appendChild(tag);

    var body = document.createElement('div');
    body.className = 'spot-card__body';

    var h3 = document.createElement('h3');
    h3.textContent = spot.name;
    body.appendChild(h3);

    var p = document.createElement('p');
    p.textContent = spot.tagline;
    body.appendChild(p);

    var meta = document.createElement('span');
    meta.className = 'spot-card__meta';
    meta.textContent = spot.location;
    body.appendChild(meta);

    card.appendChild(visual);
    card.appendChild(body);

    // 卡片淡入动画，错开一点点
    setTimeout(function () {
      card.classList.add('is-visible');
    }, reduceMotion ? 0 : index * 40);

    return card;
  }

  function renderSpots() {
    var grid = document.getElementById('spots-grid');
    var empty = document.getElementById('spots-empty');
    var loadBtn = document.getElementById('load-more-btn');
    var loadCount = document.getElementById('load-more-count');
    if (!grid) return;

    // 按类别筛选
    var filtered = state.category === 'all'
      ? SPOTS.slice()
      : SPOTS.filter(function (s) { return s.category === state.category; });

    // 截取显示数量
    var toShow = filtered.slice(0, state.visibleCount);

    // 清空并重新渲染
    grid.innerHTML = '';

    if (toShow.length === 0) {
      empty.hidden = false;
      loadBtn.hidden = true;
      return;
    }

    empty.hidden = true;
    loadBtn.hidden = false;

    for (var i = 0; i < toShow.length; i++) {
      grid.appendChild(createCard(toShow[i], i));
    }

    // 更新加载更多按钮状态
    var remaining = filtered.length - toShow.length;
    if (remaining <= 0) {
      loadBtn.disabled = true;
      loadBtn.textContent = '已全部加载';
    } else {
      loadBtn.disabled = false;
      loadBtn.innerHTML = '加载更多 <span class="load-more-count">(剩 ' + remaining + ')</span>';
    }
  }

  // ---------- Tab 筛选（防抖） ----------
  function initTabs() {
    var tabsWrap = document.querySelector('.tabs');
    if (!tabsWrap) return;

    var debouncedFilter = debounce(function (category) {
      state.category = category;
      state.visibleCount = INITIAL_COUNT;  // 切换分类时重置显示数量
      renderSpots();
    }, DEBOUNCE_MS);

    // 事件委托：给容器绑一个 click
    tabsWrap.addEventListener('click', function (e) {
      var target = e.target.closest('.tab');
      if (!target || !tabsWrap.contains(target)) return;

      var category = target.getAttribute('data-category');
      if (!category || category === state.category) return;

      // 更新按钮状态
      var allTabs = tabsWrap.querySelectorAll('.tab');
      for (var i = 0; i < allTabs.length; i++) {
        allTabs[i].classList.remove('is-active');
        allTabs[i].setAttribute('aria-selected', 'false');
      }
      target.classList.add('is-active');
      target.setAttribute('aria-selected', 'true');

      // 防抖执行筛选
      debouncedFilter(category);
    });

    // 键盘支持：左右方向键切换 Tab
    tabsWrap.addEventListener('keydown', function (e) {
      var tabs = Array.prototype.slice.call(tabsWrap.querySelectorAll('.tab'));
      var currentIndex = -1;
      for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].classList.contains('is-active')) {
          currentIndex = i;
          break;
        }
      }

      var nextIndex = currentIndex;
      if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      else return;

      e.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    });
  }

  // ---------- 加载更多 ----------
  function initLoadMore() {
    var btn = document.getElementById('load-more-btn');
    if (!btn) return;

    btn.addEventListener('click', function () {
      state.visibleCount += LOAD_STEP;
      renderSpots();
    });
  }

  // ---------- 详情模态框 ----------
  function initModal() {
    var modal = document.getElementById('spot-modal');
    if (!modal) return;

    var grid = document.getElementById('spots-grid');
    var closeBtn = modal.querySelector('.modal__close');
    var overlay = modal.querySelector('.modal__overlay');

    // 打开模态框
    function openModal(spotId) {
      var spot = null;
      for (var i = 0; i < SPOTS.length; i++) {
        if (SPOTS[i].id === spotId) {
          spot = SPOTS[i];
          break;
        }
      }
      if (!spot) return;

      // 填充内容
      var img = document.getElementById('modal-image');
      var title = document.getElementById('modal-title');
      var category = document.getElementById('modal-category');
      var desc = document.getElementById('modal-desc');
      var location = document.getElementById('modal-location');
      var time = document.getElementById('modal-time');

      if (img) { img.src = spot.image; img.alt = spot.name; }
      if (title) title.textContent = spot.name;
      if (category) category.textContent = spot.categoryLabel;
      if (desc) desc.textContent = spot.desc;
      if (location) location.textContent = spot.location;
      if (time) time.textContent = spot.time;

      // 一键导航：使用百度地图官方 Web URI API 直接标出景点位置
      var navBtn = document.getElementById('modal-nav');
      if (navBtn) {
        var spotName = encodeURIComponent(spot.name);
        if (typeof spot.lng === 'number' && typeof spot.lat === 'number') {
          // 坐标使用 GCJ-02；百度 URI API 的 location 参数顺序是“纬度,经度”
          navBtn.href = 'https://api.map.baidu.com/marker'
            + '?location=' + spot.lat + ',' + spot.lng
            + '&title=' + spotName
            + '&content=' + encodeURIComponent(spot.location)
            + '&coord_type=gcj02&output=html&src=webapp.citywalk.spots';
        } else {
          // 无坐标时降级到百度地图官方地点检索页
          navBtn.href = 'https://api.map.baidu.com/place/search'
            + '?query=' + spotName
            + '&region=' + encodeURIComponent('广州')
            + '&output=html&src=webapp.citywalk.spots';
        }
        navBtn.title = '在百度地图中查看 ' + spot.name;
      }

      // 记录当前聚焦的卡片，关闭时归还焦点
      lastFocusedCard = document.activeElement;

      // 显示模态框
      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      // 聚焦到关闭按钮
      if (closeBtn) closeBtn.focus();
    }

    // 关闭模态框
    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      // 焦点归还
      if (lastFocusedCard && typeof lastFocusedCard.focus === 'function') {
        lastFocusedCard.focus();
      }
      lastFocusedCard = null;
    }

    // 事件委托：点击卡片打开
    if (grid) {
      grid.addEventListener('click', function (e) {
        var card = e.target.closest('.spot-card');
        if (!card || !grid.contains(card)) return;
        var id = card.getAttribute('data-id');
        if (id) openModal(id);
      });

      grid.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var card = e.target.closest('.spot-card');
        if (!card || !grid.contains(card)) return;
        e.preventDefault();
        var id = card.getAttribute('data-id');
        if (id) openModal(id);
      });
    }

    // 关闭按钮和遮罩点击
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) overlay.addEventListener('click', closeModal);

    // 监听自定义事件：轮播点击时打开对应景点详情
    window.addEventListener('open-spot-modal', function (e) {
      if (e.detail && e.detail.id) openModal(e.detail.id);
    });

    // ESC 关闭 + 焦点陷阱
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }

      // 焦点陷阱：Tab 键只在模态框内循环
      if (e.key === 'Tab') {
        var focusable = modal.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          // Shift+Tab：当前是第一个，则跳到最后一个
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          // Tab：当前是最后一个，则跳到第一个
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });
  }

  // ---------- 回到顶部（本地实现，不依赖 common.js） ----------
  function initToTop() {
    var btn = document.querySelector('.spots-totop');
    if (!btn) return;

    try {
      reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      reduceMotion = false;
    }

    function goTop() {
      if (!reduceMotion) {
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

  // ---------- 精选轮播 ----------
  function initCarousel() {
    var track = document.getElementById('carousel-track');
    var dotsWrap = document.getElementById('carousel-dots');
    var prevBtn = document.querySelector('.carousel__btn--prev');
    var nextBtn = document.querySelector('.carousel__btn--next');
    var carousel = document.getElementById('featured-carousel');
    if (!track || !dotsWrap || !carousel) return;

    // 精选 4 个景点：从 SPOTS 里挑最有代表性的
    var featuredIds = ['canton-tower', 'shamian', 'chen-clan-academy', 'baiyun-mountain'];
    var featured = featuredIds.map(function (id) {
      for (var i = 0; i < SPOTS.length; i++) {
        if (SPOTS[i].id === id) return SPOTS[i];
      }
      return null;
    }).filter(Boolean);

    if (featured.length === 0) return;

    var currentIndex = 0;
    var timer = null;
    var AUTO_MS = 3000;

    // 渲染幻灯片
    featured.forEach(function (spot) {
      var slide = document.createElement('div');
      slide.className = 'carousel__slide';
      slide.setAttribute('data-id', spot.id);
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', spot.name);

      var img = document.createElement('img');
      img.src = spot.image;
      img.alt = spot.name;
      slide.appendChild(img);

      var content = document.createElement('div');
      content.className = 'carousel__slide-content';

      var tag = document.createElement('span');
      tag.className = 'carousel__slide-tag';
      tag.textContent = spot.categoryLabel;
      content.appendChild(tag);

      var title = document.createElement('h3');
      title.className = 'carousel__slide-title';
      title.textContent = spot.name;
      content.appendChild(title);

      var desc = document.createElement('p');
      desc.className = 'carousel__slide-desc';
      desc.textContent = spot.tagline;
      content.appendChild(desc);

      slide.appendChild(content);
      track.appendChild(slide);
    });

    // 渲染圆点指示器
    featured.forEach(function (spot, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel__dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', '切换到第 ' + (i + 1) + ' 张：' + spot.name);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', function () {
        goTo(i);
        resetTimer();
      });
      dotsWrap.appendChild(dot);
    });

    function goTo(index) {
      if (index < 0) index = featured.length - 1;
      if (index >= featured.length) index = 0;
      currentIndex = index;
      track.style.transform = 'translateX(' + (-index * 100) + '%)';

      // 更新圆点
      var dots = dotsWrap.querySelectorAll('.carousel__dot');
      for (var i = 0; i < dots.length; i++) {
        dots[i].classList.toggle('is-active', i === currentIndex);
        dots[i].setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      }
    }

    function next() { goTo(currentIndex + 1); }
    function prev() { goTo(currentIndex - 1); }

    function startTimer() {
      if (reduceMotion) return; // 减弱动画偏好下不自动播放
      timer = setInterval(next, AUTO_MS);
    }

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function resetTimer() {
      stopTimer();
      startTimer();
    }

    // 点击幻灯片 → 打开详情模态框
    track.addEventListener('click', function (e) {
      var slide = e.target.closest('.carousel__slide');
      if (!slide || !track.contains(slide)) return;
      var id = slide.getAttribute('data-id');
      if (id) {
        // 触发模态框（复用 initModal 里的逻辑，通过自定义事件）
        var evt = new CustomEvent('open-spot-modal', { detail: { id: id } });
        window.dispatchEvent(evt);
      }
    });

    // 箭头按钮
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); resetTimer(); });

    // 悬停暂停
    carousel.addEventListener('mouseenter', stopTimer);
    carousel.addEventListener('mouseleave', startTimer);

    // 页面不可见时暂停（省电 + 避免回来时疯狂切换）
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopTimer();
      else startTimer();
    });

    // 键盘：左右方向键切换
    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { prev(); resetTimer(); }
      else if (e.key === 'ArrowRight') { next(); resetTimer(); }
    });

    startTimer();
  }

  // ---------- 启动 ----------
  function boot() {
    initTabs();
    initLoadMore();
    initModal();
    initCarousel();
    initToTop();
    renderSpots();
  }

  // 测试钩子：仅在受控测试中读取，不改变页面行为
  window.__spotsTestHooks = {
    spots: SPOTS,
    categoryLabels: CATEGORY_LABELS,
    debounce: debounce,
    getState: function () { return { category: state.category, visibleCount: state.visibleCount }; },
    setState: function (s) { state.category = s.category; state.visibleCount = s.visibleCount; },
    renderSpots: renderSpots
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
