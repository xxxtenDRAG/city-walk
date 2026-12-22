/* mindmap.js — 黑白课程知识导图：节点渲染、连线、详情与案例跳转 */
(function () {
  'use strict';

  var ROOT_ID = 'root';

  function container(id, label, type, children, summary, tags) {
    return {
      id: id,
      label: label,
      type: type,
      children: children || [],
      summary: summary || '',
      tags: tags || []
    };
  }

  function caseNode(options) {
    options.type = options.type || 'leaf';
    options.points = options.points || [];
    options.expansions = options.expansions || [];
    options.tags = options.tags || [];
    options.codeTitle = options.codeTitle || '示例代码';
    return options;
  }

  var NODES = {
    root: container(
      'root',
      'Web 前端开发课程知识导图',
      'root',
      ['intro', 'html', 'css', 'js'],
      '这张导图以课程黑白知识树为原型，把 4 个模块、38 个知识点连接到 City Walk 的真实页面、代码和可运行示例。',
      ['HTML5', 'CSS3', 'JavaScript', '项目案例']
    ),

    /* ================= 总纲·绪论 ================= */
    intro: container(
      'intro',
      '总纲 · 绪论',
      'branch',
      ['ch1'],
      '从“前端是什么”出发，理解 HTML、CSS、JavaScript 的职责，以及浏览器从代码到页面的基本过程。',
      ['绪论', '三大技术', '开发环境']
    ),
    ch1: container(
      'ch1',
      '第1章 绪论',
      'chapter',
      ['ch1-content'],
      '课程导入章节，包含前端概念、技术分工、浏览器渲染和开发工具四个知识点。',
      ['第1章']
    ),
    'ch1-content': container(
      'ch1-content',
      '内容',
      'group',
      ['concept', 'three-tech', 'render', 'env'],
      '点击下方节点查看每个绪论知识点与项目的对应关系。',
      ['课程内容']
    ),
    concept: caseNode({
      id: 'concept',
      label: 'Web 前端开发的概念与职责',
      status: 'project',
      pages: 'ABC',
      summary: '项目是一个纯前端静态站点：用 HTML 组织内容、CSS 负责视觉与布局、JavaScript 负责轮播、筛选、校验和存储等交互。',
      points: [
        '三名成员按页面拆分：卢润湘负责首页与公共模块，倪佳音负责景点页，杨舒晴负责美食页。',
        '公共页头、导航和基础变量集中在 common.css / common.js，三页共享统一的视觉与交互规范。',
        '项目不依赖前端框架或构建工具，浏览器直接运行。'
      ],
      codeTitle: 'index.html · 页面骨架',
      code: [
        '<header class="site-header">City Walk · 广州</header>',
        '<main>',
        '  <section class="hero" aria-labelledby="hero-title">...</section>',
        '</main>',
        '<footer class="home-footer">...</footer>'
      ].join('\n'),
      link: { label: '打开首页案例', href: 'index.html#hero-title', kind: 'project' },
      expansions: ['三人分工与 Git 分支协作', '公共模块 common.css / common.js', '纯静态部署'],
      tags: ['项目定位', '团队协作', '静态站点']
    }),
    'three-tech': caseNode({
      id: 'three-tech',
      label: '前端三大技术：HTML / CSS / JavaScript',
      status: 'project',
      pages: 'A',
      summary: 'City Walk 用 HTML 搭结构、CSS 做样式、JavaScript 写行为，三者在每个页面中清晰分工。',
      points: [
        'HTML：header、main、section、figure、form 等搭建语义化结构。',
        'CSS：Flex、Grid、变量、渐变、动画和媒体查询负责布局与视觉。',
        'JavaScript：动态渲染、事件委托、模态框、表单校验、localStorage 负责交互。'
      ],
      codeTitle: '三者的典型协同',
      code: [
        '<link rel="stylesheet" href="common.css">',
        '<button id="hero-cta">开始漫游</button>',
        '<script src="common.js"></script>',
        '',
        '/* common.css */',
        '.hero__cta { background: var(--cw-orange); }',
        '',
        '// index.js',
        'window.addEventListener("load", function () {',
        '  console.log("页面交互已就绪");',
        '});'
      ].join('\n'),
      link: { label: '打开首页查看三者协作', href: 'index.html#hero-title', kind: 'project' },
      expansions: ['HTML 结构层', 'CSS 表现层', 'JavaScript 行为层'],
      tags: ['HTML', 'CSS', 'JavaScript']
    }),
    render: caseNode({
      id: 'render',
      label: '浏览器与页面渲染过程',
      status: 'sample',
      summary: '浏览器把 HTML 解析为 DOM、CSS 解析为样式规则，再完成布局、绘制与合成。项目用 defer、DOMContentLoaded 和未显式指定的样式顺序保持加载稳定。',
      points: [
        '项目脚本放在 body 末尾或通过 defer 延后执行，保证操作 DOM 时元素已经存在。',
        'common.js 与页面脚本都在 DOMContentLoaded 后初始化，避免拿到 null 节点。',
        '右侧实验区给出一个可观察的 DOMContentLoaded 示例。'
      ],
      codeTitle: 'defer 与 DOMContentLoaded',
      code: [
        '<p id="render-status">页面解析中…</p>',
        '<script defer>',
        '  document.addEventListener("DOMContentLoaded", function () {',
        '    document.getElementById("render-status").textContent = "DOM 已就绪";',
        '  });',
        '</script>'
      ].join('\n'),
      link: { label: '查看页面渲染示例 ↓', href: '#demo-render', kind: 'demo' },
      tags: ['DOM', 'defer', 'DOMContentLoaded']
    }),
    env: caseNode({
      id: 'env',
      label: '开发工具与运行环境',
      status: 'project',
      pages: 'A',
      summary: '项目采用 VS Code 编辑、Chrome 调试和静态服务器运行；报告记录中还使用 Playwright 做自动化回归验证。',
      points: [
        '无需 npm 或打包工具：项目文件即可直接运行，也可用任意静态服务器托管。',
        '使用 Chrome DevTools 检查布局、网络、无障碍树与事件监听器。',
        '报告记录了 Node vm 单元测试、Python 静态检查与 Playwright 驱动 Edge 截图。'
      ],
      codeTitle: '本地运行与目录结构',
      code: [
        'city-walk-main/',
        '├─ index.html · spots.html · food.html · mindmap.html',
        '├─ css/   common · index · spots · food · mindmap',
        '├─ js/    common · index · spots · food · mindmap',
        '└─ assets/  图片素材',
        '',
        '# 可选：在本目录启动静态服务器',
        'python -m http.server 8000'
      ].join('\n'),
      link: { label: '打开站点查看运行环境', href: 'index.html', kind: 'project' },
      expansions: ['VS Code + Chrome DevTools', '静态服务器运行', 'Playwright 自动化实测'],
      tags: ['开发工具', '本地运行', '自动化测试']
    }),

    /* ================= HTML5 · 结构与 API ================= */
    html: container(
      'html',
      'HTML5 · 结构与 API',
      'branch',
      ['ch2', 'ch11', 'ch12', 'ch13', 'ch14'],
      '从基础标签、语义化结构和表单，到拖放、媒体、地理定位等 HTML5 API；项目实现在前六个知识点中较完整。',
      ['HTML5', '表单', '拖放', '媒体', '定位']
    ),
    ch2: container(
      'ch2',
      '第2章 HTML5 基础',
      'chapter',
      ['html-doc', 'html-tags', 'html-link', 'html-semantic', 'form-basic', 'html5-new'],
      '项目三页都使用标准文档结构、语义化标签、图片与链接、基础表单控件及 HTML5 数据属性。',
      ['第2章', 'HTML5基础']
    ),
    'html-doc': caseNode({
      id: 'html-doc',
      label: '文档结构：DOCTYPE / html / head / body',
      status: 'project',
      pages: 'ABC',
      summary: '三张页面都使用一致的 HTML5 文档骨架，并在 head 中设置 UTF-8、视口、描述和页面标题。',
      points: [
        '<!DOCTYPE html> 触发标准模式。',
        '<html lang="zh-CN"> 明确页面语言，利于无障碍和搜索引擎。',
        'head 中包含 charset、viewport、description、title 和公共样式表。'
      ],
      codeTitle: 'index.html · 文档骨架',
      code: [
        '<!DOCTYPE html>',
        '<html lang="zh-CN">',
        '<head>',
        '  <meta charset="UTF-8">',
        '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
        '  <meta name="description" content="广州城市漫游 · 首页">',
        '  <title>广州城市漫游 · City Walk Guangzhou</title>',
        '</head>',
        '<body>...</body>',
        '</html>'
      ].join('\n'),
      link: { label: '打开首页查看文档结构', href: 'index.html#hero-title', kind: 'project' },
      expansions: ['lang 与无障碍', '响应式 viewport', 'SEO description'],
      tags: ['DOCTYPE', 'head', '文档结构']
    }),
    'html-tags': caseNode({
      id: 'html-tags',
      label: '常用标签：标题、段落、列表、表格',
      status: 'project',
      pages: 'AC',
      summary: 'City Walk 大量使用 h1–h3、p、ul、figure / figcaption 等标签；报告与课程导图展示了表格的扩展写法。',
      points: [
        '标题层级：每页一个 h1，分区使用 h2，卡片与条目使用 h3。',
        '列表：导航、页脚快速链接、留言列表均使用 ul / li。',
        '表格并未用于主页面布局，但可用 table / th / td 组织结构化数据。'
      ],
      codeTitle: '常用标签示例',
      code: [
        '<h2>精选路线</h2>',
        '<p>三条经典漫步路线，总有一条适合今天的你。</p>',
        '<ul>',
        '  <li>珠江新城 · 花城广场</li>',
        '  <li>陈家祠 · 永庆坊</li>',
        '</ul>',
        '<table>',
        '  <tr><th>路线</th><th>步行公里</th></tr>',
        '  <tr><td>山水之间</td><td>12</td></tr>',
        '</table>'
      ].join('\n'),
      link: { label: '打开首页查看标题与列表', href: 'index.html#features', kind: 'project' },
      expansions: ['h1 → h2 → h3 标题层级', 'figure / figcaption 图注', '表格数据化展示'],
      tags: ['标题', '段落', '列表', '表格']
    }),
    'html-link': caseNode({
      id: 'html-link',
      label: '超链接与图像',
      status: 'project',
      pages: 'ABC',
      summary: '导航、英雄区按钮、模态框“一键导航”都使用 a 标签；景点卡片、轮播和美食图片设置 alt 与 loading="lazy"。',
      points: [
        '页面之间使用相对路径链接，如 index.html、spots.html、food.html。',
        '外部地图链接设置 target="_blank" 与 rel="noopener"，并附可读的 aria-label / title。',
        '功能图片都写 alt；装饰性图标写 aria-hidden="true"。'
      ],
      codeTitle: '链接与图片',
      code: [
        '<a href="spots.html" class="hero__cta">开始漫游</a>',
        '<a href="https://api.map.baidu.com/..." target="_blank" rel="noopener">一键导航</a>',
        '<img src="assets/b-canton-tower.jpg" alt="广州塔" loading="lazy">'
      ].join('\n'),
      link: { label: '打开景点页查看图片与地图链接', href: 'spots.html#spots-grid', kind: 'project' },
      expansions: ['lazy loading 图片懒加载', 'target + rel=noopener', 'alt 与 aria-label'],
      tags: ['a', 'img', '无障碍']
    }),
    'html-semantic': caseNode({
      id: 'html-semantic',
      label: '语义化标签：header / nav / main / article / footer',
      status: 'project',
      pages: 'ABC',
      summary: '三页共用 header + nav + main，内容区用 section 和 aria-labelledby 关联标题，卡片用 article，页脚使用 footer。',
      points: [
        'header / nav：公共页头与主导航，移动端由 common.js 控制折叠。',
        'main / section：每个业务分区都由标题和 aria-labelledby 标识。',
        'article / figure：景点卡片、美食卡片与图注具有明确语义。'
      ],
      codeTitle: '景点页 · 语义化结构',
      code: [
        '<header class="site-header">',
        '  <nav class="nav" aria-label="主导航">...</nav>',
        '</header>',
        '<main>',
        '  <section class="featured-section" aria-labelledby="featured-title">',
        '    <h2 id="featured-title">精选推荐</h2>',
        '  </section>',
        '</main>',
        '<footer class="spots-footer">...</footer>'
      ].join('\n'),
      link: { label: '打开景点页查看语义化结构', href: 'spots.html#featured-carousel', kind: 'project' },
      expansions: ['aria-labelledby 分区关联', 'article 卡片语义', 'figure / figcaption 图文配对'],
      tags: ['header', 'nav', 'main', 'section', 'article', 'footer']
    }),
    'form-basic': caseNode({
      id: 'form-basic',
      label: '表单基础控件',
      status: 'project',
      pages: 'C',
      summary: '美食页留言区使用 label、input、textarea、button，并用 required、type、minlength 等属性声明基础约束。',
      points: [
        'label 的 for 与输入框 id 一一对应。',
        'input[type=email] 负责邮箱类型约束，minlength 与 required 负责必填和长度。',
        '每个控件通过 aria-describedby 关联错误提示区域。'
      ],
      codeTitle: 'food.html · 留言表单',
      code: [
        '<form id="message-form" novalidate>',
        '  <label for="msg-name">昵称</label>',
        '  <input id="msg-name" name="name" type="text" required minlength="2">',
        '  <label for="msg-email">邮箱</label>',
        '  <input id="msg-email" name="email" type="email" required>',
        '  <label for="msg-text">留言</label>',
        '  <textarea id="msg-text" name="text" required minlength="5"></textarea>',
        '  <button type="submit">提交留言</button>',
        '</form>'
      ].join('\n'),
      link: { label: '打开美食页表单案例', href: 'food.html#message-form', kind: 'project' },
      expansions: ['label for 关联', '输入类型与约束属性', 'aria-describedby 错误提示'],
      tags: ['form', 'input', 'textarea', 'label']
    }),
    'html5-new': caseNode({
      id: 'html5-new',
      label: 'HTML5 新增特性概览',
      status: 'project',
      pages: 'ABC',
      summary: 'City Walk 实际使用语义化结构、data-* 数据属性、原生表单验证、localStorage、CustomEvent、CSS 变量等现代 Web 能力。',
      points: [
        '语义化标签与 ARIA 配合，提升结构可读性和键盘可达性。',
        'data-* 属性保存目标数字、评分 key、景点 id 等状态。',
        '表单约束、Web Storage、自定义事件都已落地到交互。'
      ],
      codeTitle: 'HTML5 常用能力组合',
      code: [
        '<div class="stat-card__num" data-target="128">0</div>',
        '<input type="email" required autocomplete="email">',
        '<div class="rating" data-key="shrimp-dumpling" role="slider" tabindex="0"></div>',
        '',
        'window.localStorage.setItem("citywalk-food-messages", JSON.stringify(list));',
        'window.dispatchEvent(new CustomEvent("open-spot-modal", { detail: { id: "canton-tower" } }));'
      ].join('\n'),
      link: { label: '打开首页查看 HTML5 综合应用', href: 'index.html#stats', kind: 'project' },
      expansions: ['data-* 状态数据', '原生表单约束', 'Web Storage', 'CustomEvent'],
      tags: ['HTML5', 'data-*', '语义化']
    }),
    ch11: container(
      'ch11',
      '第11章 HTML5 拖放API',
      'chapter',
      ['drag-attr', 'drag-events', 'drop-events', 'datatransfer'],
      'City Walk 主站没有使用拖放交互，导图页在下方补充了一个可实际拖动的实验区。',
      ['第11章', '拖放API']
    ),
    'drag-attr': caseNode({
      id: 'drag-attr',
      label: 'draggable 属性',
      status: 'sample',
      summary: '在 HTML 元素上设置 draggable="true"，元素就允许被鼠标或触控板拖动。',
      points: [
        '默认情况下图片和链接可拖动；普通 div 需显式设置 draggable="true"。',
        '拖放页实验区的三张知识点卡片均设置了该属性。'
      ],
      codeTitle: '可拖动元素',
      code: '<div class="drag-card" draggable="true" data-id="semantic">语义化标签</div>',
      link: { label: '打开拖放实验区 ↓', href: '#demo-drag', kind: 'demo' },
      tags: ['draggable', 'HTML5拖放']
    }),
    'drag-events': caseNode({
      id: 'drag-events',
      label: '拖放事件：dragstart / drag / dragend',
      status: 'sample',
      summary: '拖动源元素时依次触发 dragstart、drag、dragend；dragstart 用于写入数据，dragend 用于清理样式和记录结果。',
      points: [
        'dragstart：记录被拖动元素，并调用 dataTransfer.setData。',
        'drag：拖动过程中持续触发，可用于实时状态提示。',
        'dragend：无论是否成功放下都会触发，适合移除拖动样式。'
      ],
      codeTitle: 'dragstart / drag / dragend',
      code: [
        'card.addEventListener("dragstart", function (e) {',
        '  e.dataTransfer.setData("text/plain", card.id);',
        '  card.classList.add("is-dragging");',
        '});',
        'card.addEventListener("dragend", function () {',
        '  card.classList.remove("is-dragging");',
        '});'
      ].join('\n'),
      link: { label: '打开拖放实验区 ↓', href: '#demo-drag', kind: 'demo' },
      tags: ['dragstart', 'drag', 'dragend']
    }),
    'drop-events': caseNode({
      id: 'drop-events',
      label: '放置事件：dragenter / dragover / drop',
      status: 'sample',
      summary: '拖入目标区域触发 dragenter，悬停触发 dragover，放下触发 drop；必须在 dragover 中调用 preventDefault 才能允许放置。',
      points: [
        'dragenter：目标区域进入时可高亮。',
        'dragover：持续触发，需 preventDefault 才能触发 drop。',
        'drop：读取数据并完成移动。'
      ],
      codeTitle: '放置区域事件',
      code: [
        'zone.addEventListener("dragenter", function () {',
        '  zone.classList.add("is-over");',
        '});',
        'zone.addEventListener("dragover", function (e) {',
        '  e.preventDefault();',
        '});',
        'zone.addEventListener("drop", function (e) {',
        '  e.preventDefault();',
        '  zone.classList.remove("is-over");',
        '  var id = e.dataTransfer.getData("text/plain");',
        '  zone.appendChild(document.getElementById(id));',
        '});'
      ].join('\n'),
      link: { label: '打开拖放实验区 ↓', href: '#demo-drag', kind: 'demo' },
      tags: ['dragenter', 'dragover', 'drop', 'preventDefault']
    }),
    datatransfer: caseNode({
      id: 'datatransfer',
      label: 'dataTransfer 对象传递数据',
      status: 'sample',
      summary: '拖放事件对象中的 dataTransfer 用于在 dragstart 写入数据，在 drop 中读出数据。',
      points: [
        'setData 通常使用 text/plain 保存元素 id 或简单文本。',
        'getData 只能在 drop 阶段读取，dragover 阶段受浏览器安全策略限制。',
        '实验区使用 dataTransfer 传递卡片 id，再移动对应的 DOM 节点。'
      ],
      codeTitle: '写入与读取 dataTransfer',
      code: [
        '// dragstart',
        'e.dataTransfer.setData("text/plain", card.dataset.id);',
        'e.dataTransfer.effectAllowed = "move";',
        '',
        '// drop',
        'var id = e.dataTransfer.getData("text/plain");'
      ].join('\n'),
      link: { label: '打开拖放实验区 ↓', href: '#demo-drag', kind: 'demo' },
      tags: ['dataTransfer', 'setData', 'getData']
    }),
    ch12: caseNode({
      id: 'ch12',
      type: 'chapter',
      label: '第12章 HTML5 表单API',
      status: 'project',
      pages: 'C',
      summary: '美食页使用 novalidate 接管原生校验，通过 input 事件读取 validity（valueMissing、typeMismatch、tooShort 等），实时显示中文错误并切换红绿状态。',
      points: [
        'input 事件触发实时校验；submit 时再次校验全部字段，防止绕过。',
        '对脚本赋值不触发 tooShort 的情况，补充了 minLength 手动兜底。',
        '提交成功后重置表单，并单独清理红绿状态，避免误报“必填”。'
      ],
      codeTitle: 'food.js · ValidityState 实时校验',
      code: [
        'function messageFor(input) {',
        '  var v = input.validity;',
        '  if (v.valueMissing) return "此项为必填";',
        '  if (v.typeMismatch) return "请输入有效的邮箱地址";',
        '  if (v.tooShort || (input.minLength > 0 && input.value.length < input.minLength)) {',
        '    return "至少需要 " + input.minLength + " 个字符";',
        '  }',
        '  return "";',
        '}'
      ].join('\n'),
      link: { label: '打开表单实时校验案例', href: 'food.html#message-form', kind: 'project' },
      expansions: ['novalidate 接管校验', 'invalid / valid 状态反馈', '提交前二次校验'],
      tags: ['ValidityState', '表单API', '实时校验']
    }),
    ch13: caseNode({
      id: 'ch13',
      type: 'chapter',
      label: '第13章 HTML5 媒体API',
      status: 'sample',
      summary: '项目暂未使用音视频元素。导图页使用原生 audio 控件播放脚本生成的提示音，演示媒体元素的加载与播放控制。',
      points: [
        'audio / video 可直接用 controls 属性使用浏览器原生控制条。',
        '媒体元素提供 play()、pause()、currentTime、volume 等接口。',
        '本页实验区会生成一个短提示音并绑定到 audio.src。'
      ],
      codeTitle: 'HTML5 音频与视频',
      code: [
        '<audio id="demo-audio" controls preload="none"></audio>',
        '<video controls width="360" src="demo.mp4"></video>',
        '',
        'var audio = document.getElementById("demo-audio");',
        'audio.play();',
        'audio.pause();'
      ].join('\n'),
      link: { label: '播放媒体 API 示例 ↓', href: '#demo-media', kind: 'demo' },
      tags: ['audio', 'video', 'controls']
    }),
    ch14: caseNode({
      id: 'ch14',
      type: 'chapter',
      label: '第14章 HTML5 地理定位API',
      status: 'sample',
      summary: '项目的一键导航使用百度地图 URI API，并没有调用浏览器地理定位。本页补充 navigator.geolocation 的授权、成功与失败处理。',
      points: [
        'getCurrentPosition(success, error, options) 异步返回经纬度与精度。',
        '浏览器定位需要用户授权，且通常只能在 localhost 或 HTTPS 下使用。',
        '若定位被拒绝或超时，应给用户明确的状态反馈。'
      ],
      codeTitle: '浏览器地理定位',
      code: [
        'navigator.geolocation.getCurrentPosition(',
        '  function (position) {',
        '    console.log(position.coords.latitude, position.coords.longitude);',
        '  },',
        '  function (error) {',
        '    console.log("定位失败：", error.message);',
        '  },',
        '  { enableHighAccuracy: false, timeout: 8000 }',
        ');'
      ].join('\n'),
      link: { label: '打开定位实验区 ↓', href: '#demo-geo', kind: 'demo' },
      tags: ['navigator.geolocation', '经纬度', '权限']
    }),

    /* ================= CSS 与页面交互 ================= */
    css: container(
      'css',
      'CSS 与页面交互',
      'branch',
      ['ch3', 'ch16', 'ch17', 'ch9', 'ch10', 'ch15'],
      '从选择器、盒模型、定位到 CSS3、响应式布局、DOM、事件和 Web 存储；除基础浮动外，项目对现代页面交互覆盖较完整。',
      ['CSS', '响应式', 'DOM', '事件', 'Web存储']
    ),
    ch3: container(
      'ch3',
      '第3章 CSS基础',
      'chapter',
      ['css-import', 'css-selector', 'css-cascade', 'css-box', 'css-position', 'css-props'],
      '项目使用外部样式表、类与伪类选择器、CSS 变量继承、border-box 盒模型以及 fixed / absolute 定位。',
      ['第3章', 'CSS基础']
    ),
    'css-import': caseNode({
      id: 'css-import',
      label: '引入方式：行内 / 内部 / 外部',
      status: 'project',
      pages: 'ABC',
      summary: '三页通过 link 引入 common.css 和页面样式表；脚本在轮播和评分中用少量行内 style 动态更新 transform 与 width。',
      points: [
        '外部样式：common.css + index.css / spots.css / food.css，便于复用与缓存。',
        '行内样式：index.js 设置 track.style.transform，food.js 设置评分填充宽度。',
        '页面未使用大量内部 style，样式与结构保持分离。'
      ],
      codeTitle: '外部样式 + 必要时的行内状态',
      code: [
        '<link rel="stylesheet" href="common.css">',
        '<link rel="stylesheet" href="index.css">',
        '',
        '// index.js：脚本按状态更新行内 transform',
        'track.style.transform = "translateX(" + (-current * 100) + "%)";'
      ].join('\n'),
      link: { label: '打开首页查看外部样式', href: 'index.html#hero-title', kind: 'project' },
      expansions: ['公共样式 + 页面样式分层', '脚本动态样式', '缓存版本参数 ?v='],
      tags: ['link', '外部样式表', '行内样式']
    }),
    'css-selector': caseNode({
      id: 'css-selector',
      label: '选择器：标签、类、ID、后代、伪类',
      status: 'project',
      pages: 'ABC',
      summary: '项目样式中同时使用了元素、类、ID、后代、属性、伪类与伪元素选择器，例如 .nav a.active、.food-card:nth-child(even)、.modal[hidden]。',
      points: [
        '标签/类：section h2、.spot-card、.rating-base。',
        '后代/状态：.nav a.active、.spot-card:hover、.modal[hidden]。',
        '结构伪类：.food-card:nth-child(odd/even) 实现交替底色。'
      ],
      codeTitle: '常用选择器组合',
      code: [
        '.nav a.active { color: var(--cw-white); font-weight: 700; }',
        '.food-card:nth-child(even) { background: #faeeda; }',
        '.food-card:nth-child(odd)  { background: #fffdf9; }',
        '.modal[hidden] { display: none; }',
        '.spot-card:hover .spot-card__visual img { transform: scale(1.06); }'
      ].join('\n'),
      link: { label: '打开美食页查看交替底色', href: 'food.html#food-grid', kind: 'project' },
      expansions: ['属性选择器 [hidden]', 'nth-child 奇偶样式', 'focus-visible 键盘焦点'],
      tags: ['标签选择器', '类选择器', 'ID', '后代', '伪类']
    }),
    'css-cascade': caseNode({
      id: 'css-cascade',
      label: '优先级与继承',
      status: 'project',
      pages: 'A',
      summary: '项目用 :root 定义统一变量，后代继承字体与颜色；更具体的状态选择器（如 .nav a.active）覆盖默认样式。',
      points: [
        '公共颜色、阴影、缓动集中定义在 :root，页面通过 var() 复用。',
        'body 的字体和文字颜色会被后代元素继承。',
        '同权重规则后写者生效；局部类与状态类提高针对性。'
      ],
      codeTitle: 'CSS 变量与层叠',
      code: [
        ':root {',
        '  --cw-blue: #17335c;',
        '  --cw-orange: #d98a3a;',
        '  --cw-ease: 0.3s ease;',
        '}',
        'body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }',
        '.nav a { color: rgba(255,255,255,.78); }',
        '.nav a.active { color: #fff; font-weight: 700; }'
      ].join('\n'),
      link: { label: '打开首页查看公共色板', href: 'index.html#home-carousel', kind: 'project' },
      expansions: [':root 设计令牌', 'var() 全局复用', '状态类覆盖'],
      tags: ['优先级', '继承', 'CSS变量']
    }),
    'css-box': caseNode({
      id: 'css-box',
      label: '盒模型：content / padding / border / margin',
      status: 'project',
      pages: 'B',
      summary: 'common.css 用 box-sizing: border-box 统一计算方式，卡片、表单、模态框都通过 padding、border、border-radius 控制尺寸与留白。',
      points: [
        '全局 border-box：设置 width 时包含 padding 和 border，布局更可预测。',
        '卡片与表单通过 padding 形成内边距，通过 margin / gap 控制外部间距。',
        'border-radius 与 overflow:hidden 配合裁切图片。'
      ],
      codeTitle: 'common.css · 盒模型重置',
      code: [
        '*, *::before, *::after { box-sizing: border-box; }',
        '',
        '.spot-card {',
        '  padding: 0;',
        '  border: 1px solid var(--cw-line);',
        '  border-radius: 16px;',
        '  overflow: hidden;',
        '}'
      ].join('\n'),
      link: { label: '打开景点卡片查看盒模型', href: 'spots.html#spots-grid', kind: 'project' },
      expansions: ['border-box', 'padding / gap 留白体系', 'overflow 裁切'],
      tags: ['盒模型', 'padding', 'border', 'margin']
    }),
    'css-position': caseNode({
      id: 'css-position',
      label: '浮动与定位：float / position',
      status: 'project',
      pages: 'ABC',
      summary: '项目的主布局主要使用 Flex 与 Grid，没有用 float 做页面布局；定位体系大量使用 fixed、absolute 和 relative。',
      points: [
        'site-header 与回顶按钮使用 position: fixed 固定在视口边缘。',
        '轮播按钮、评分金色填充层、模态框遮罩使用 position: absolute。',
        'float 未用于项目核心布局，基础示例保留传统 float 写法供对照。'
      ],
      codeTitle: '项目中的定位组合',
      code: [
        '.site-header { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; }',
        '.to-top { position: fixed; right: 24px; bottom: 24px; }',
        '.rating { position: relative; }',
        '.rating-fill { position: absolute; left: 0; top: 0; overflow: hidden; }',
        '',
        '/* float 基础示例（项目未用于布局） */',
        '.thumb { float: left; width: 160px; margin-right: 16px; }'
      ].join('\n'),
      link: { label: '打开首页查看固定页头', href: 'index.html#hero-title', kind: 'project' },
      expansions: ['fixed 固定页头', 'absolute 层叠评分', 'Flex/Grid 替代 float'],
      tags: ['float', 'position', 'fixed', 'absolute', 'relative']
    }),
    'css-props': caseNode({
      id: 'css-props',
      label: '常用属性：字体、文本、背景、边框',
      status: 'project',
      pages: 'A',
      summary: '全站统一字体栈、文本行高、背景渐变与边框样式，并通过变量保证色彩一致。',
      points: [
        '字体：PingFang SC / Microsoft YaHei / Segoe UI 系统字体栈。',
        '文本：行高、字重、字距和颜色层级区分标题、正文和说明。',
        '背景与边框：linear-gradient 兜底、卡片边框、圆角和阴影。'
      ],
      codeTitle: '常用视觉属性',
      code: [
        'body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; line-height: 1.6; }',
        '.card {',
        '  color: #22304a;',
        '  background: #fff;',
        '  border: 1px solid #e3e9f2;',
        '  border-radius: 16px;',
        '  box-shadow: 0 6px 24px rgba(23, 51, 92, 0.10);',
        '}'
      ].join('\n'),
      link: { label: '打开首页查看主题样式', href: 'index.html#home-carousel', kind: 'project' },
      expansions: ['系统字体栈', '颜色层级', '渐变与阴影'],
      tags: ['字体', '文本', '背景', '边框']
    }),
    ch16: caseNode({
      id: 'ch16',
      type: 'chapter',
      label: '第16章 CSS3技术',
      status: 'project',
      pages: 'ABC',
      summary: '项目综合使用 transition、transform、@keyframes、linear-gradient、CSS 变量、backdrop-filter、object-fit 和 prefers-reduced-motion。',
      points: [
        '首页 Hero 背景缓慢放大、滚动箭头弹跳，卡片悬停上浮并加深阴影。',
        '景点模态框淡入滑入，轮播轨道平滑切换；美食评分用层叠裁切表现半星。',
        '“减少动态效果”媒体查询关闭非必要动画，保证可访问性。'
      ],
      codeTitle: 'CSS3 动效组合',
      code: [
        '.spot-card { transition: transform .3s ease, box-shadow .3s ease; }',
        '.spot-card:hover { transform: translateY(-4px); box-shadow: 0 16px 32px rgba(0,0,0,.14); }',
        '',
        '@keyframes heroZoom { from { transform: scale(1); } to { transform: scale(1.08); } }',
        '.hero__media { animation: heroZoom 10s ease-out both; }',
        '',
        '@media (prefers-reduced-motion: reduce) { .hero__media { animation: none; } }'
      ].join('\n'),
      link: { label: '打开首页查看 Hero 动效', href: 'index.html#hero-title', kind: 'project' },
      expansions: ['transition + transform', '@keyframes 动画', 'linear-gradient 遮罩', 'prefers-reduced-motion'],
      tags: ['CSS3', '过渡', '变换', '关键帧', '渐变']
    }),
    ch17: caseNode({
      id: 'ch17',
      type: 'chapter',
      label: '第17章 响应式布局',
      status: 'project',
      pages: 'ABC',
      summary: '三页以 760px 为主要断点：导航折叠为汉堡菜单，景点 Grid 三列转单列，美食双列和留言双栏转单列。',
      points: [
        'common.css 在 max-width:760px 下显示 .nav-toggle 并展开纵向导航。',
        '景点页三列卡片变单列；美食页 .food-grid 与 .message-layout 在 760px 以下转单列。',
        '使用 clamp() 形成流式字号和间距，prefers-reduced-motion 适配减弱动画偏好。'
      ],
      codeTitle: '响应式断点',
      code: [
        '@media (max-width: 760px) {',
        '  .nav-toggle { display: inline-flex; }',
        '  .spots-grid { grid-template-columns: 1fr; }',
        '  .food-grid, .message-layout { grid-template-columns: 1fr; }',
        '  .site-header { height: 60px; }',
        '}',
        '',
        '@media (prefers-reduced-motion: reduce) {',
        '  * { scroll-behavior: auto !important; }',
        '}'
      ].join('\n'),
      link: { label: '打开美食页（可缩小窗口测试）', href: 'food.html#food-grid', kind: 'project' },
      expansions: ['760px 断点', '汉堡导航', 'Grid 转单列', '流式 clamp()'],
      tags: ['响应式', '@media', '移动端']
    }),
    ch9: caseNode({
      id: 'ch9',
      type: 'chapter',
      label: '第9章 DOM',
      status: 'project',
      pages: 'ABC',
      summary: '景点卡片、轮播幻灯片、圆点、美食留言全部由 JavaScript 动态创建并渲染到页面。',
      points: [
        '使用 querySelector / getElementById 获取节点，createElement / appendChild 创建并插入内容。',
        '通过 classList、setAttribute、dataset 和 style 控制状态。',
        '留言渲染只用 textContent，避免用户输入被当作 HTML 执行。'
      ],
      codeTitle: 'spots.js · DOM 动态渲染',
      code: [
        'var card = document.createElement("article");',
        'card.className = "spot-card";',
        'card.setAttribute("data-id", spot.id);',
        'card.setAttribute("aria-label", spot.name + "，点击查看详情");',
        '',
        'var title = document.createElement("h3");',
        'title.textContent = spot.name;',
        'card.appendChild(title);',
        'grid.appendChild(card);'
      ].join('\n'),
      link: { label: '打开景点页查看动态卡片', href: 'spots.html#spots-grid', kind: 'project' },
      expansions: ['创建与插入节点', 'classList / dataset 状态', 'textContent 防注入'],
      tags: ['DOM', 'createElement', 'textContent']
    }),
    ch10: caseNode({
      id: 'ch10',
      type: 'chapter',
      label: '第10章 事件',
      status: 'project',
      pages: 'BC',
      summary: '项目覆盖 click、keydown、input、submit、mousemove、mouseleave、scroll、resize、visibilitychange 及自定义事件。',
      points: [
        '事件委托：Tab 容器、卡片容器只绑定一次 click，通过 e.target.closest 判断目标。',
        '键盘操作：Tab 左右方向键、模态框 ESC 与焦点陷阱、评分方向键。',
        '自定义事件 open-spot-modal 把轮播点击与详情模态框解耦。'
      ],
      codeTitle: '事件委托与自定义事件',
      code: [
        'tabsWrap.addEventListener("click", function (e) {',
        '  var target = e.target.closest(".tab");',
        '  if (!target) return;',
        '  debouncedFilter(target.getAttribute("data-category"));',
        '});',
        '',
        'window.dispatchEvent(new CustomEvent("open-spot-modal", {',
        '  detail: { id: spot.id }',
        '}));'
      ].join('\n'),
      link: { label: '打开景点页查看事件案例', href: 'spots.html#tabs', kind: 'project' },
      expansions: ['事件委托', '键盘与焦点管理', '自定义事件', 'passive 滚动监听'],
      tags: ['click', 'keydown', 'input', 'submit', 'CustomEvent']
    }),
    ch15: caseNode({
      id: 'ch15',
      type: 'chapter',
      label: '第15章 HTML5 Web存储API',
      status: 'project',
      pages: 'C',
      summary: '美食页留言使用 localStorage 持久化，刷新后仍能按时间倒序显示最近 20 条；存储不可用时降级到内存数组。',
      points: [
        '键名 citywalk-food-messages 保存 JSON 字符串。',
        'readMessages / writeMessages 包在 try/catch 中，storageWorks 记录可用性。',
        '写入后 slice(-20) 只保留最近 20 条；渲染时 reverse() 倒序显示。'
      ],
      codeTitle: 'food.js · localStorage 持久化',
      code: [
        'var STORAGE_KEY = "citywalk-food-messages";',
        '',
        'function readMessages() {',
        '  try {',
        '    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");',
        '  } catch (err) {',
        '    return memoryFallback.slice();',
        '  }',
        '}',
        '',
        'localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20)));'
      ].join('\n'),
      link: { label: '打开美食页留言墙案例', href: 'food.html#message-list', kind: 'project' },
      expansions: ['JSON 序列化', '异常与内存降级', '最近 20 条限制', 'textContent 安全渲染'],
      tags: ['localStorage', 'Web Storage', 'JSON']
    }),

    /* ================= JavaScript 语言核心 ================= */
    js: container(
      'js',
      'JavaScript 语言核心',
      'branch',
      ['ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch18'],
      '项目以原生 JavaScript 实现全部交互，覆盖变量、类型、运算、数组、对象、函数与闭包；仅正则表达式未单独使用。',
      ['JavaScript', '基础语法', '对象', '函数', '正则']
    ),
    ch4: container(
      'ch4',
      '第4章 JavaScript基础(上)',
      'chapter',
      ['js-import', 'js-vars', 'js-types', 'js-op', 'js-debug'],
      '脚本统一在 body 末尾引入并以 IIFE 隔离作用域，集中体现变量、数据类型、运算符和调试方式。',
      ['第4章', 'JS基础(上)']
    ),
    'js-import': caseNode({
      id: 'js-import',
      label: '引入方式与执行位置',
      status: 'project',
      pages: 'ABC',
      summary: '每个页面在 body 末尾先引入 common.js，再引入页面脚本；各脚本用 IIFE 和 DOMContentLoaded 保证作用域与执行时机。',
      points: [
        '外部脚本放在 body 底部，避免脚本执行时目标 DOM 尚未解析。',
        'IIFE 包裹页面脚本，避免全局变量污染。',
        'common.js 先加载，页面脚本再加载；DOMContentLoaded 后统一初始化。'
      ],
      codeTitle: 'index.html · 脚本位置',
      code: [
        '<body>',
        '  <main>...</main>',
        '  <script src="common.js"></script>',
        '  <script src="index.js"></script>',
        '</body>',
        '',
        '// index.js',
        '(function () {',
        '  "use strict";',
        '  document.addEventListener("DOMContentLoaded", function () {',
        '    initCarousel();',
        '  });',
        '})();'
      ].join('\n'),
      link: { label: '打开首页查看脚本加载', href: 'index.html#hero-title', kind: 'project' },
      expansions: ['IIFE 作用域隔离', 'DOMContentLoaded 执行时机', '外链脚本顺序'],
      tags: ['script', 'IIFE', 'DOMContentLoaded']
    }),
    'js-vars': caseNode({
      id: 'js-vars',
      label: '变量与常量：var / let / const',
      status: 'project',
      pages: 'ABC',
      summary: '项目脚本主要使用 var 保持课程/旧浏览器兼容，同时用大写命名的变量表达常量语义；现代代码可优先用 let / const。',
      points: [
        'common.js / spots.js / food.js 中的模块变量多用 var，位于 IIFE 内部。',
        'STORAGE_KEY、INTERVAL、DEBOUNCE_MS 等常量使用全大写命名。',
        '扩展建议：块级作用域用 let，不重新赋值的引用用 const。'
      ],
      codeTitle: '项目写法与现代化对照',
      code: [
        'var current = 0;                  // 项目内使用 var',
        'var STORAGE_KEY = "citywalk-food-messages";',
        'var INTERVAL = 3000;',
        '',
        '// 现代 JS 可写为：',
        'let nextIndex = 0;',
        'const STORAGE_KEY = "citywalk-food-messages";'
      ].join('\n'),
      link: { label: '打开首页查看脚本变量', href: 'index.html#home-carousel', kind: 'project' },
      expansions: ['var 函数作用域', 'let 块级作用域', 'const 常量约定'],
      tags: ['var', 'let', 'const', '作用域']
    }),
    'js-types': caseNode({
      id: 'js-types',
      label: '数据类型：数值、字符串、布尔、undefined、null',
      status: 'project',
      pages: 'ABC',
      summary: '项目状态对象中同时出现数字、字符串、布尔值、数组、对象、null 和 undefined 的实际用法。',
      points: [
        '数字：轮播索引、评分、计时器间隔、经纬度。',
        '字符串：景点名称、分类、DOM 文本和 class 名称。',
        '布尔：hidden、isVisible、storageWorks；null / undefined 用于状态初始化与缺失判断。'
      ],
      codeTitle: '常见数据类型',
      code: [
        'var name = "广州塔";             // string',
        'var count = 36;                  // number',
        'var active = true;               // boolean',
        'var selected = null;             // 尚未选择',
        'var missing;                     // undefined',
        'var coords = { lat: 23.1066, lng: 113.3245 }; // object'
      ].join('\n'),
      link: { label: '打开景点数据查看类型用法', href: 'spots.html#spots-grid', kind: 'project' },
      expansions: ['原始类型', '数组与对象', 'null / undefined 判空'],
      tags: ['number', 'string', 'boolean', 'null', 'undefined']
    }),
    'js-op': caseNode({
      id: 'js-op',
      label: '运算符与类型转换',
      status: 'project',
      pages: 'ABC',
      summary: '项目大量使用算术、比较、逻辑、三元、取模、字符串拼接与显式转换来控制轮播、筛选和评分。',
      points: [
        '算术与取模：轮播索引循环 (-current + slides.length) % slides.length。',
        '比较与逻辑：===、&&、||、!，统一使用严格相等避免隐式转换。',
        '转换：parseInt、Number、String、toLocaleString、!!Boolean。'
      ],
      codeTitle: '常见运算符',
      code: [
        'var target = parseInt(el.getAttribute("data-target"), 10) || 0;',
        'var isActive = i === current;',
        'var next = (index + slides.length) % slides.length;',
        'var progress = Math.min((now - startAt) / DURATION, 1);',
        'var valid = input.value.length >= input.minLength && input.value.trim() !== "";'
      ].join('\n'),
      link: { label: '打开首页查看计数与轮播运算', href: 'index.html#stats', kind: 'project' },
      expansions: ['严格相等 ===', '短路与默认值', '显式数值转换', '取模循环'],
      tags: ['运算符', '类型转换', 'parseInt']
    }),
    'js-debug': caseNode({
      id: 'js-debug',
      label: '注释与调试方法',
      status: 'project',
      pages: 'ABC',
      summary: '项目代码包含模块注释、函数注释，以及只读测试钩子；可配合 Chrome DevTools 断点、控制台和 Playwright 自动化定位问题。',
      points: [
        'common.js / spots.js / food.js 均按功能分区并写有中文注释。',
        'window.__spotsTestHooks / __foodTestHooks 暴露纯函数与状态读取接口，便于自动化测试。',
        '调试时可观察 DOM 属性、localStorage、事件监听器和可访问性树。'
      ],
      codeTitle: '调试与测试钩子',
      code: [
        'console.log("[spots] state", state);',
        '',
        'window.__spotsTestHooks = {',
        '  spots: SPOTS,',
        '  debounce: debounce,',
        '  getState: function () { return state; },',
        '  renderSpots: renderSpots',
        '};'
      ].join('\n'),
      link: { label: '打开景点页在控制台调试', href: 'spots.html#tabs', kind: 'project' },
      expansions: ['Chrome DevTools 断点', '测试钩子只读暴露', '注释分区与命名'],
      tags: ['注释', 'console', '断点', '自动化测试']
    }),
    ch5: caseNode({
      id: 'ch5',
      type: 'chapter',
      label: '第5章 JavaScript基础(下)',
      status: 'project',
      pages: 'AB',
      summary: '项目用它处理流程控制、数组筛选、分页截取和遍历渲染：景点页 SPOTS.filter / slice / for 与首页 forEach 都有实际应用。',
      points: [
        '条件分支：按 category 选择全部或筛选结果。',
        '数组方法：filter 筛选、slice 截取、forEach 遍历生成圆点。',
        '循环：renderSpots 中使用 for 循环创建卡片，保持执行顺序。'
      ],
      codeTitle: 'spots.js · 数组与流程控制',
      code: [
        'var filtered = state.category === "all"',
        '  ? SPOTS.slice()',
        '  : SPOTS.filter(function (s) { return s.category === state.category; });',
        '',
        'var toShow = filtered.slice(0, state.visibleCount);',
        'for (var i = 0; i < toShow.length; i++) {',
        '  grid.appendChild(createCard(toShow[i], i));',
        '}'
      ].join('\n'),
      link: { label: '打开景点筛选页案例', href: 'spots.html#tabs', kind: 'project' },
      expansions: ['filter 筛选', 'slice 分页', 'forEach / for 循环'],
      tags: ['流程控制', '数组', 'filter', 'slice']
    }),
    ch6: caseNode({
      id: 'ch6',
      type: 'chapter',
      label: '第6章 JavaScript基础',
      status: 'project',
      pages: 'AC',
      summary: '项目用到 Date、Math、JSON、Number、String、Array 等内置对象完成时间格式化、缓动计算、存储序列化与数据校验。',
      points: [
        'Date：留言时间格式化；Math：requestAnimationFrame 缓动与评分取整。',
        'JSON：localStorage 数据序列化和解析。',
        'Number.isFinite / isNaN：筛选合法坐标与无效时间。'
      ],
      codeTitle: '内置对象应用',
      code: [
        'var d = new Date(ts);',
        'var value = Math.min(5, Math.max(0, Math.round(value * 100) / 100));',
        'var eased = 1 - Math.pow(1 - progress, 3);',
        'var list = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");',
        'if (!Number.isFinite(clientX)) return 0;'
      ].join('\n'),
      link: { label: '打开美食页查看留言时间与评分', href: 'food.html#message-list', kind: 'project' },
      expansions: ['Date 时间处理', 'Math 数值计算', 'JSON 序列化', 'Number 校验'],
      tags: ['Date', 'Math', 'JSON', 'Number']
    }),
    ch7: caseNode({
      id: 'ch7',
      type: 'chapter',
      label: '第7章 JavaScript对象',
      status: 'project',
      pages: 'ABC',
      summary: '项目用对象数组描述景点数据，用对象保存留言条目、事件 detail、状态和测试钩子，是数据驱动页面的核心。',
      points: [
        'SPOTS 由 10 个景点对象组成，包含 id、name、category、image、desc、lng、lat。',
        '留言条目为 { name, email, text, time }，序列化后写入 localStorage。',
        'CustomEvent 的 detail 传递景点 id；配置对象保存轮播间隔等参数。'
      ],
      codeTitle: 'spots.js · 对象数据模型',
      code: [
        'var spot = {',
        '  id: "canton-tower",',
        '  name: "广州塔",',
        '  category: "landmark",',
        '  image: "assets/b-canton-tower.jpg",',
        '  lng: 113.3245,',
        '  lat: 23.1066',
        '};',
        '',
        'window.dispatchEvent(new CustomEvent("open-spot-modal", {',
        '  detail: { id: spot.id }',
        '}));'
      ].join('\n'),
      link: { label: '打开景点页体验对象数据渲染', href: 'spots.html#spots-grid', kind: 'project' },
      expansions: ['数组对象数据模型', '配置对象', 'CustomEvent.detail', '测试钩子对象'],
      tags: ['对象', '数组对象', 'CustomEvent']
    }),
    ch8: caseNode({
      id: 'ch8',
      type: 'chapter',
      label: '第8章 函数',
      status: 'project',
      pages: 'ABC',
      summary: '项目采用命名函数、回调函数、高阶函数和闭包实现模块化与防抖；几乎每个交互都由函数封装。',
      points: [
        'IIFE 模块 + 命名函数（initCarousel、initTabs、initForm）按职责拆分。',
        '回调：事件监听、setTimeout、setInterval、requestAnimationFrame、数组方法。',
        '闭包：debounce 捕获 timer 和 fn，防抖函数在 200ms 内只执行一次。'
      ],
      codeTitle: 'spots.js · 闭包防抖',
      code: [
        'function debounce(fn, delay) {',
        '  var timer = null;',
        '  return function () {',
        '    var context = this;',
        '    var args = arguments;',
        '    if (timer) clearTimeout(timer);',
        '    timer = setTimeout(function () {',
        '      fn.apply(context, args);',
        '      timer = null;',
        '    }, delay);',
        '  };',
        '}'
      ].join('\n'),
      link: { label: '打开景点 Tab 查看防抖函数', href: 'spots.html#tabs', kind: 'project' },
      expansions: ['高阶函数 debounce', '闭包保存 timer', '回调与定时器', 'IIFE 模块化'],
      tags: ['函数', '闭包', '回调', '防抖']
    }),
    ch18: caseNode({
      id: 'ch18',
      type: 'chapter',
      label: '第18章 正则表达式',
      status: 'sample',
      summary: 'City Walk 的邮箱校验交给 HTML5 type="email" 与 validity.typeMismatch，没有手写正则。这里补充一个可交互手机号正则示例。',
      points: [
        '正则字面量 /^1[3-9]\\d{9}$/ 表示 1 开头、第二位 3–9、共 11 位数字。',
        'test() 返回布尔值，适合表单即时校验。',
        '真实项目建议同时做格式校验与服务端校验，不能只依赖前端。'
      ],
      codeTitle: '手机号正则示例',
      code: String.raw`var phoneReg = /^1[3-9]\d{9}$/;
if (phoneReg.test(phone)) {
  status.textContent = "手机号格式正确";
} else {
  status.textContent = "手机号格式不正确";
}`,
      link: { label: '打开正则实验区 ↓', href: '#demo-regex', kind: 'demo' },
      tags: ['正则表达式', 'test()', '手机号校验']
    })
  };

  var viewport = document.getElementById('mindmap-viewport');
  var stageWrap = document.getElementById('mindmap-stage-wrap');
  var stage = document.getElementById('mindmap-stage');
  var nodesLayer = document.getElementById('mindmap-nodes');
  var linksSvg = document.getElementById('mindmap-links');
  var panel = document.getElementById('mindmap-panel');
  var metricsBox = document.getElementById('mindmap-metrics');
  var zoomLabel = document.getElementById('zoom-label');

  var state = {
    order: [],
    leafCount: 0,
    maxDepth: 0,
    selectedId: '',
    zoom: 0.85,
    autoFit: true,
    canvasWidth: 0,
    canvasHeight: 0,
    nodeEls: {},
    paths: []
  };

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function countByStatus(status) {
    return Object.keys(NODES).filter(function (id) {
      return NODES[id].status === status;
    }).length;
  }

  function renderMetrics() {
    if (!metricsBox) return;
    metricsBox.textContent = '';
    var totalCases = countByStatus('project') + countByStatus('sample');
    var items = [
      [String(totalCases), '个知识案例'],
      [String(countByStatus('project')), '个项目已实现'],
      [String(countByStatus('sample')), '个基础示例'],
      ['5', '个可运行演示']
    ];
    items.forEach(function (item) {
      var box = makeEl('div', 'mindmap-metric');
      box.appendChild(makeEl('strong', '', item[0]));
      box.appendChild(makeEl('span', '', item[1]));
      metricsBox.appendChild(box);
    });
  }

  function assignHierarchy() {
    state.order = [];
    state.leafCount = 0;
    state.maxDepth = 0;

    function visit(id, depth, parentId) {
      var node = NODES[id];
      if (!node) return;
      node.depth = depth;
      node.parentId = parentId || '';
      state.maxDepth = Math.max(state.maxDepth, depth);
      state.order.push(id);

      if (node.children && node.children.length) {
        var rows = [];
        node.children.forEach(function (childId) {
          visit(childId, depth + 1, id);
          rows.push(NODES[childId].row);
        });
        node.row = (rows[0] + rows[rows.length - 1]) / 2;
      } else {
        node.row = state.leafCount;
        state.leafCount += 1;
      }
    }

    visit(ROOT_ID, 0, '');
  }

  function renderNodes() {
    nodesLayer.textContent = '';
    state.nodeEls = {};

    state.order.forEach(function (id) {
      var node = NODES[id];
      var button = makeEl('button', 'mindmap-node mindmap-node--' + node.type);
      button.type = 'button';
      button.setAttribute('data-id', id);
      button.setAttribute('aria-label', node.label + (node.status ? '，' + (node.status === 'project' ? '项目已实现' : '基础示例') : ''));
      button.appendChild(makeEl('span', 'node-label', node.label));

      if (node.status) {
        var badgeText = node.status === 'project' ? '项目' : '示例';
        var badgeCls = 'node-badge node-badge--' + node.status +
          (node.status === 'project' && node.pages ? ' node-badge--pages-' + node.pages : '');
        button.appendChild(makeEl('span', badgeCls, badgeText));
      }

      if (node.expansions && node.expansions.length) {
        var expand = makeEl('span', 'node-expand', '+' + node.expansions.length);
        expand.title = '包含 ' + node.expansions.length + ' 个项目扩展要点';
        button.appendChild(expand);
      }

      button.addEventListener('click', function () {
        selectNode(id, false);
      });

      nodesLayer.appendChild(button);
      state.nodeEls[id] = button;
    });
  }

  function drawLinks() {
    while (linksSvg.firstChild) linksSvg.removeChild(linksSvg.firstChild);
    state.paths = [];

    state.order.forEach(function (id) {
      var node = NODES[id];
      if (!node.children || !node.children.length) return;

      node.children.forEach(function (childId) {
        var child = NODES[childId];
        var x1 = node.x + node.width;
        var y1 = node.y + node.height / 2;
        var x2 = child.x;
        var y2 = child.y + child.height / 2;
        var midX = (x1 + x2) / 2;

        var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M ' + x1 + ' ' + y1 + ' C ' + midX + ' ' + y1 + ', ' + midX + ' ' + y2 + ', ' + x2 + ' ' + y2);
        path.setAttribute('data-parent', id);
        path.setAttribute('data-child', childId);
        linksSvg.appendChild(path);
        state.paths.push(path);
      });
    });
  }

  function layoutMap() {
    var rowStep = 54;
    var topPadding = 30;
    var columnGap = 74;
    var columnWidths = [];
    var xPositions = [];

    state.order.forEach(function (id) {
      var node = NODES[id];
      var button = state.nodeEls[id];
      node.width = button.offsetWidth;
      node.height = button.offsetHeight;
      columnWidths[node.depth] = Math.max(columnWidths[node.depth] || 0, node.width);
    });

    xPositions[0] = 30;
    for (var depth = 1; depth <= state.maxDepth; depth += 1) {
      xPositions[depth] = xPositions[depth - 1] + columnWidths[depth - 1] + columnGap;
    }

    var maxRight = 0;
    state.order.forEach(function (id) {
      var node = NODES[id];
      node.x = xPositions[node.depth];
      node.y = topPadding + node.row * rowStep + (rowStep - node.height) / 2;
      var button = state.nodeEls[id];
      button.style.left = node.x + 'px';
      button.style.top = node.y + 'px';
      maxRight = Math.max(maxRight, node.x + node.width);
    });

    state.canvasWidth = Math.ceil(maxRight + 32);
    state.canvasHeight = Math.ceil(topPadding * 2 + state.leafCount * rowStep);

    stage.style.width = state.canvasWidth + 'px';
    stage.style.height = state.canvasHeight + 'px';
    linksSvg.setAttribute('width', String(state.canvasWidth));
    linksSvg.setAttribute('height', String(state.canvasHeight));
    linksSvg.setAttribute('viewBox', '0 0 ' + state.canvasWidth + ' ' + state.canvasHeight);

    drawLinks();
    updateSelectionClasses();
  }

  function calculateFitZoom() {
    var available = Math.max(300, viewport.clientWidth - 24);
    var ratio = available / state.canvasWidth;
    return Math.max(0.55, Math.min(0.95, Math.round(ratio * 100) / 100));
  }

  function applyZoom(zoom, automatic) {
    state.zoom = Math.max(0.5, Math.min(1.3, Math.round(zoom * 100) / 100));
    state.autoFit = !!automatic;
    stage.style.transform = 'scale(' + state.zoom + ')';
    stageWrap.style.width = Math.ceil(state.canvasWidth * state.zoom) + 'px';
    stageWrap.style.height = Math.ceil(state.canvasHeight * state.zoom) + 'px';
    zoomLabel.textContent = Math.round(state.zoom * 100) + '%';
  }

  function centerNode(id, smooth) {
    var node = NODES[id];
    if (!node) return;
    var targetLeft = (node.x + node.width / 2) * state.zoom - viewport.clientWidth / 2;
    var targetTop = (node.y + node.height / 2) * state.zoom - viewport.clientHeight / 2;
    var behavior = smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto';
    viewport.scrollTo({
      left: Math.max(0, targetLeft),
      top: Math.max(0, targetTop),
      behavior: behavior
    });
  }

  function getPathIds(id) {
    var ids = {};
    var current = NODES[id];
    while (current) {
      ids[current.id] = true;
      current = current.parentId ? NODES[current.parentId] : null;
    }
    return ids;
  }

  function updateSelectionClasses() {
    if (!state.selectedId) return;
    var pathIds = getPathIds(state.selectedId);

    state.order.forEach(function (id) {
      var button = state.nodeEls[id];
      button.classList.toggle('is-selected', id === state.selectedId);
      button.classList.toggle('is-path', id !== state.selectedId && !!pathIds[id]);
      button.setAttribute('aria-pressed', id === state.selectedId ? 'true' : 'false');
    });

    state.paths.forEach(function (path) {
      var childId = path.getAttribute('data-child');
      path.classList.toggle('is-path', !!pathIds[childId]);
    });
  }

  function getBranchName(id) {
    var current = NODES[id];
    var branch = '课程总览';
    while (current) {
      if (current.type === 'branch') branch = current.label;
      current = current.parentId ? NODES[current.parentId] : null;
    }
    return branch;
  }

  function typeLabel(node) {
    if (node.type === 'root') return '课程总览';
    if (node.type === 'branch') return '知识模块';
    if (node.type === 'group') return '内容分组';
    return '章节知识点';
  }

  function copyText(text, button) {
    function done() {
      var original = button.textContent;
      button.textContent = '已复制';
      window.setTimeout(function () { button.textContent = original; }, 1400);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (err) {}
    document.body.removeChild(area);
    done();
  }

  function appendSection(parent, title, className) {
    var section = makeEl('section', 'panel-section' + (className ? ' ' + className : ''));
    if (title) section.appendChild(makeEl('h3', '', title));
    parent.appendChild(section);
    return section;
  }

  function addChildNavigation(node, parent) {
    if (!node.children || !node.children.length) return;
    var title = node.type === 'root' ? '四大知识模块' : '下级知识点';
    var section = appendSection(parent, title);
    var list = makeEl('div', 'panel-children');

    node.children.forEach(function (childId) {
      var child = NODES[childId];
      var button = makeEl('button', 'panel-child-btn');
      button.type = 'button';
      button.appendChild(makeEl('span', '', child.label));
      var arrow = makeEl('span', '', child.status ? (child.status === 'project' ? '项目 →' : '示例 →') : '→');
      button.appendChild(arrow);
      button.addEventListener('click', function () {
        selectNode(childId, true);
      });
      list.appendChild(button);
    });
    section.appendChild(list);
  }

  function addPoints(parent, title, points) {
    if (!points || !points.length) return;
    var section = appendSection(parent, title);
    var list = makeEl('ul', 'panel-points');
    points.forEach(function (point) {
      list.appendChild(makeEl('li', '', point));
    });
    section.appendChild(list);
  }

  function addExpansions(parent, expansions) {
    if (!expansions || !expansions.length) return;
    var section = appendSection(parent, '思维导图扩展');
    var chips = makeEl('div', 'panel-chips');
    expansions.forEach(function (item) {
      chips.appendChild(makeEl('span', 'panel-chip', item));
    });
    section.appendChild(chips);
  }

  function addCode(parent, node) {
    if (!node.code) return;
    var section = appendSection(parent, '代码示例');
    var toolbar = makeEl('div', 'code-toolbar');
    toolbar.appendChild(makeEl('span', '', node.codeTitle || '示例代码'));
    var copy = makeEl('button', 'copy-code-btn', '复制代码');
    copy.type = 'button';
    copy.addEventListener('click', function () { copyText(node.code, copy); });
    toolbar.appendChild(copy);
    section.appendChild(toolbar);
    var pre = makeEl('pre', 'panel-code');
    pre.appendChild(makeEl('code', '', node.code));
    section.appendChild(pre);
  }

  function addCaseLink(parent, node) {
    if (!node.link) return;
    var link = makeEl('a', 'panel-case-link' + (node.link.kind === 'demo' ? ' panel-case-link--demo' : ''));
    link.href = node.link.href;
    if (node.link.href.indexOf('http') === 0) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    link.appendChild(makeEl('span', '', node.link.label));
    link.appendChild(makeEl('span', '', node.link.kind === 'demo' ? '↓' : '→'));
    parent.appendChild(link);
  }

  function renderPanel(node) {
    panel.textContent = '';

    var meta = makeEl('div', 'panel-meta');
    meta.appendChild(makeEl(
      'span',
      '',
      node.type === 'root' ? '课程总览' : typeLabel(node) + ' · ' + getBranchName(node.id)
    ));
    if (node.status) {
      var statusCls = 'panel-status panel-status--' + node.status +
        (node.status === 'project' && node.pages ? ' panel-status--pages-' + node.pages : '');
      meta.appendChild(makeEl(
        'span',
        statusCls,
        node.status === 'project' ? '项目已实现' : '基础示例'
      ));
    }
    panel.appendChild(meta);

    var title = makeEl('h2', 'panel-title', node.label);
    title.id = 'mindmap-panel-title';
    panel.appendChild(title);

    if (node.summary) panel.appendChild(makeEl('p', 'panel-summary', node.summary));

    if (node.tags && node.tags.length) {
      var tags = makeEl('div', 'panel-tags');
      node.tags.forEach(function (tag) { tags.appendChild(makeEl('span', 'panel-tag', tag)); });
      panel.appendChild(tags);
    }

    if (node.type === 'root') {
      addPoints(panel, '使用说明', [
        '黑色实心徽标表示 City Walk 已实现，点击“打开案例”可跳到对应页面或锚点。',
        '白底描边徽标表示项目暂未单独实现，节点提供基础代码与可运行演示。',
        '节点右侧的 +N 表示点击后可查看 N 个项目扩展要点。'
      ]);
    }

    addChildNavigation(node, panel);

    if (node.status === 'project') {
      addPoints(panel, '项目实现细节', node.points);
      addExpansions(panel, node.expansions);
    } else if (node.status === 'sample') {
      addPoints(panel, '基础示例说明', node.points);
    }

    addCode(panel, node);
    addCaseLink(panel, node);
  }

  function selectNode(id, shouldCenter) {
    if (!NODES[id]) return;
    state.selectedId = id;
    updateSelectionClasses();
    renderPanel(NODES[id]);
    if (shouldCenter) centerNode(id, true);

    if (shouldCenter && window.innerWidth <= 1080) {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function bindToolbar() {
    var zoomOut = document.getElementById('zoom-out');
    var zoomIn = document.getElementById('zoom-in');
    var zoomFit = document.getElementById('zoom-fit');
    var centerRoot = document.getElementById('center-root');

    if (zoomOut) {
      zoomOut.addEventListener('click', function () {
        applyZoom(state.zoom - 0.1, false);
      });
    }
    if (zoomIn) {
      zoomIn.addEventListener('click', function () {
        applyZoom(state.zoom + 0.1, false);
      });
    }
    if (zoomFit) {
      zoomFit.addEventListener('click', function () {
        applyZoom(calculateFitZoom(), true);
      });
    }
    if (centerRoot) {
      centerRoot.addEventListener('click', function () {
        centerNode(ROOT_ID, true);
      });
    }
  }

  function resizeMap() {
    layoutMap();
    applyZoom(state.autoFit ? calculateFitZoom() : state.zoom, state.autoFit);
  }

  /* ---------- 扩展示例实验区 ---------- */
  function initRenderDemo() {
    var status = document.getElementById('render-demo-status');
    var bar = document.getElementById('render-demo-progress');
    if (!status || !bar) return;

    status.textContent = 'HTML 已解析，等待 DOMContentLoaded…';
    window.setTimeout(function () {
      status.textContent = 'DOMContentLoaded 已触发：脚本可安全操作 DOM';
      bar.style.width = '100%';
    }, 120);
  }

  function initDragDemo() {
    var log = document.getElementById('drag-log');
    var cards = document.querySelectorAll('.drag-card');
    var zones = document.querySelectorAll('.drop-zone');
    if (!cards.length || !zones.length || !log) return;

    var lines = [];
    function writeLog(text) {
      lines.push(text);
      if (lines.length > 7) lines.shift();
      log.textContent = lines.join('\n');
    }

    Array.prototype.forEach.call(cards, function (card) {
      card.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', card.id);
        e.dataTransfer.effectAllowed = 'move';
        card.classList.add('is-dragging');
        writeLog('dragstart → dataTransfer 写入 ' + card.id);
      });
      card.addEventListener('drag', function () {
        if (lines[lines.length - 1] !== 'drag → 正在拖动') writeLog('drag → 正在拖动');
      });
      card.addEventListener('dragend', function () {
        card.classList.remove('is-dragging');
        writeLog('dragend → 清理拖动状态');
      });
    });

    Array.prototype.forEach.call(zones, function (zone) {
      zone.addEventListener('dragenter', function () {
        zone.classList.add('is-over');
        writeLog('dragenter → 进入「' + zone.getAttribute('data-zone') + '」');
      });
      zone.addEventListener('dragover', function (e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
      });
      zone.addEventListener('dragleave', function (e) {
        if (!zone.contains(e.relatedTarget)) zone.classList.remove('is-over');
      });
      zone.addEventListener('drop', function (e) {
        e.preventDefault();
        zone.classList.remove('is-over');
        var id = e.dataTransfer.getData('text/plain');
        var card = document.getElementById(id);
        if (!card) return;
        zone.appendChild(card);
        var empty = zone.querySelector('.drop-zone__empty');
        if (empty) empty.hidden = true;
        writeLog('drop → 读取 dataTransfer 并移动到「' + zone.getAttribute('data-zone') + '」');
      });
    });
  }

  function buildToneUrl() {
    var sampleRate = 8000;
    var duration = 0.42;
    var sampleCount = Math.floor(sampleRate * duration);
    var buffer = new ArrayBuffer(44 + sampleCount * 2);
    var view = new DataView(buffer);

    function writeString(offset, text) {
      for (var i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i));
    }

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + sampleCount * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, sampleCount * 2, true);

    for (var i = 0; i < sampleCount; i += 1) {
      var t = i / sampleRate;
      var envelope = Math.min(1, i / 300) * Math.max(0, 1 - t / duration);
      var sample = Math.sin(2 * Math.PI * 440 * t) * 0.28 * envelope;
      view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sample)) * 32767, true);
    }

    return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
  }

  function initMediaDemo() {
    var audio = document.getElementById('demo-audio');
    var status = document.getElementById('media-status');
    if (!audio || !status) return;
    try {
      audio.src = buildToneUrl();
      status.textContent = '已生成 440Hz 提示音，点击播放';
    } catch (err) {
      status.textContent = '当前浏览器无法生成示例音频';
    }
  }

  function initGeoDemo() {
    var button = document.getElementById('geo-btn');
    var output = document.getElementById('geo-output');
    if (!button || !output) return;

    button.addEventListener('click', function () {
      if (!navigator.geolocation) {
        output.textContent = '当前浏览器不支持地理定位';
        return;
      }
      output.textContent = '正在请求定位授权…';
      button.disabled = true;
      navigator.geolocation.getCurrentPosition(
        function (position) {
          var c = position.coords;
          output.textContent = '纬度 ' + c.latitude.toFixed(5) + '，经度 ' + c.longitude.toFixed(5) + '，精度约 ' + Math.round(c.accuracy) + ' 米';
          button.disabled = false;
        },
        function (error) {
          var detail = error.code === 1 ? '用户拒绝了定位权限' : (error.code === 2 ? '位置信息不可用' : '定位超时');
          output.textContent = '定位失败：' + detail;
          button.disabled = false;
        },
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
      );
    });
  }

  function initRegexDemo() {
    var input = document.getElementById('regex-phone');
    var button = document.getElementById('regex-btn');
    var output = document.getElementById('regex-output');
    if (!input || !button || !output) return;

    function validate() {
      var value = input.value.trim();
      var reg = /^1[3-9]\d{9}$/;
      if (reg.test(value)) {
        output.textContent = '手机号格式正确';
      } else {
        output.textContent = '手机号格式不正确';
      }
    }

    button.addEventListener('click', validate);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') validate();
    });
    validate();
  }

  function init() {
    if (!viewport || !stageWrap || !stage || !nodesLayer || !linksSvg || !panel) return;
    renderMetrics();
    assignHierarchy();
    renderNodes();
    layoutMap();
    bindToolbar();
    applyZoom(calculateFitZoom(), true);

    var initialId = ROOT_ID;
    var queryMatch = /[?&]node=([^&]+)/.exec(location.search);
    if (queryMatch) {
      initialId = decodeURIComponent(queryMatch[1]);
    } else if (location.hash.indexOf('#node-') === 0) {
      initialId = decodeURIComponent(location.hash.slice(6));
    }
    if (!NODES[initialId]) initialId = ROOT_ID;

    window.__mindmapTestHooks = {
      nodes: NODES,
      order: state.order,
      selectNode: selectNode,
      getState: function () {
        return {
          selectedId: state.selectedId,
          zoom: state.zoom,
          canvasWidth: state.canvasWidth,
          canvasHeight: state.canvasHeight
        };
      }
    };

    selectNode(initialId, false);
    centerNode(initialId, false);

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeMap, 120);
    });

    initRenderDemo();
    initDragDemo();
    initMediaDemo();
    initGeoDemo();
    initRegexDemo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
