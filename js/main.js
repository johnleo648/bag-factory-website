/* ========================================
   探星箱包产品目录网站 - 主脚本
   产品数据内联，双语支持
   ======================================== */

// ── 产品数据（内联，同步自 products.json） ──
const PRODUCT_DATA = [
  { id:"p01", name:"复古马鞍斜挎包", nameEn:"Vintage Saddle Crossbody", category:"斜挎包", image:"images/p01.jpg", material:"头层牛皮 / 复古黄铜五金", materialEn:"Genuine Leather / Brass Hardware", desc:"经典马鞍造型斜挎包，意大利头层牛皮贴合身形，可调节肩带适配不同身高。", descEn:"Classic saddle silhouette in Italian leather with adjustable strap.", size:"24×18×7cm", weight:"0.48kg", colors:4 },
  { id:"p02", name:"大容量通勤托特包", nameEn:"Oversized Commuter Tote", category:"托特包", image:"images/p02.jpg", material:"16安加密帆布 / 植鞣牛皮提手", materialEn:"Heavy Canvas / Veg-Tan Handle", desc:"超大容量托特包型，厚实帆布挺括有型，内置电脑隔层，上班逛街两不误。", descEn:"Spacious tote in structured canvas with padded laptop compartment.", size:"38×28×14cm", weight:"0.65kg", colors:5 },
  { id:"p03", name:"菱格金属链条小方包", nameEn:"Quilted Chain Mini Bag", category:"链条包", image:"images/p03.jpg", material:"优质PU / 金属链条肩带", materialEn:"Premium PU / Chain Strap", desc:"经典菱格纹配金属链条，小巧精致容量刚好，内置多卡位，晚宴约会点睛配饰。", descEn:"Signature quilted design with gold-tone chain strap, perfect for evenings.", size:"18×12×6cm", weight:"0.35kg", colors:4 },
  { id:"p04", name:"抽绳束口水桶包", nameEn:"Drawstring Bucket Bag", category:"水桶包", image:"images/p04.jpg", material:"二层牛皮 / 麂皮内衬", materialEn:"Split Leather / Suede Lining", desc:"经典水桶造型搭配抽绳束口，底部金属脚钉防护耐磨，复古文艺范。", descEn:"Classic bucket shape with drawstring closure and metal feet, vintage charm.", size:"22×18×22cm", weight:"0.52kg", colors:3 },
  { id:"p05", name:"简约气质手提包", nameEn:"Minimal Top-Handle Bag", category:"手提包", image:"images/p05.jpg", material:"头层牛皮 / 磁吸翻盖", materialEn:"Genuine Leather / Magnetic Flap", desc:"极简线条手提包，挺括包身不塌型，磁吸翻盖开合便利，通勤约会轻松驾驭。", descEn:"Clean-lined top-handle with structured body and magnetic flap closure.", size:"28×20×10cm", weight:"0.62kg", colors:3 },
  { id:"p06", name:"半月流苏单肩包", nameEn:"Half-Moon Fringe Shoulder Bag", category:"单肩包", image:"images/p06.jpg", material:"优质PU / 流苏装饰", materialEn:"Premium PU / Fringe Detail", desc:"半月弧形设计修饰身形，灵动流苏点缀增添飘逸感，可拆卸长肩带多背法。", descEn:"Curved half-moon shape with playful fringe, detachable long strap included.", size:"26×18×8cm", weight:"0.42kg", colors:5 },
  { id:"p07", name:"轻量尼龙双肩包", nameEn:"Lightweight Nylon Backpack", category:"双肩包", image:"images/p07.jpg", material:"420D防撕裂尼龙 / YKK拉链", materialEn:"420D Ripstop Nylon / YKK Zipper", desc:"轻量化设计仅0.38kg，防泼水尼龙面料雨天无忧，多隔层科学收纳。", descEn:"Ultra-light at 0.38kg, water-repellent nylon with smart multi-pocket organization.", size:"34×26×14cm", weight:"0.38kg", colors:4 },
  { id:"p08", name:"翻盖马鞍单肩包", nameEn:"Flap Saddle Shoulder Bag", category:"马鞍包", image:"images/p08.jpg", material:"头层植鞣牛皮 / 古铜色五金", materialEn:"Veg-Tan Leather / Antique Brass", desc:"经典马鞍包型致敬复古风，全手工缝线细腻耐看，翻盖磁吸扣开合。", descEn:"Heritage saddle shape with hand-stitched details and magnetic flap closure.", size:"22×19×8cm", weight:"0.55kg", colors:2 },
  { id:"p09", name:"珍珠装饰链条包", nameEn:"Pearl-Trim Chain Bag", category:"链条包", image:"images/p09.jpg", material:"缎面PU / 仿珍珠链条", materialEn:"Satin PU / Pearl-Accent Chain", desc:"珍珠链条温柔吸睛，缎面质感高级感拉满，小巧包身搭配礼服裙装。", descEn:"Satin finish with pearl-accented chain strap, elegant evening companion.", size:"16×11×5cm", weight:"0.28kg", colors:3 },
  { id:"p10", name:"法式鳄鱼纹手提包", nameEn:"French Croc-Embossed Satchel", category:"手提包", image:"images/p10.jpg", material:"鳄鱼纹压花牛皮 / 锁扣五金", materialEn:"Croc-Embossed Leather / Turn-Lock", desc:"鳄鱼纹压花经典大气，梯形包身容量充裕，金属锁扣精致点缀。", descEn:"Croc-embossed satchel with trapezoid silhouette and polished turn-lock.", size:"30×22×11cm", weight:"0.72kg", colors:2 },
  { id:"p11", name:"褶皱云朵单肩包", nameEn:"Ruched Cloud Shoulder Bag", category:"单肩包", image:"images/p11.jpg", material:"软面PU / 磁吸扣", materialEn:"Soft PU / Magnetic Closure", desc:"云朵褶皱设计温柔慵懒，软面材质轻盈贴合身体，大容量一包通吃日常。", descEn:"Cloud-like ruched silhouette in soft material with roomy interior.", size:"32×22×14cm", weight:"0.38kg", colors:4 },
  { id:"p12", name:"迷你方糖斜挎包", nameEn:"Mini Cube Crossbody", category:"斜挎包", image:"images/p12.jpg", material:"二层牛皮 / 可拆卸肩带", materialEn:"Split Leather / Detachable Strap", desc:"巴掌大的方糖造型玲珑可爱，装下手机口红即可出门，拍照凹造型利器。", descEn:"Adorable cube silhouette fits phone and lipstick, perfect mini statement piece.", size:"12×9×5cm", weight:"0.22kg", colors:5 }
];

// ── 8 个箱包品类（双语） ──
const CATEGORIES = [
  { cn:'单肩包', en:'Shoulder Bag' },
  { cn:'斜挎包', en:'Crossbody Bag' },
  { cn:'手提包', en:'Top-Handle Bag' },
  { cn:'双肩包', en:'Backpack' },
  { cn:'链条包', en:'Chain Bag' },
  { cn:'托特包', en:'Tote Bag' },
  { cn:'水桶包', en:'Bucket Bag' },
  { cn:'马鞍包', en:'Saddle Bag' }
];

// ── 导航栏滚动效果 ──
function initNavbar() {
  var navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', function() {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  });
}

// ── 移动端菜单切换 ──
function initMobileMenu() {
  var toggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;
  toggle.addEventListener('click', function() { navLinks.classList.toggle('open'); });
  navLinks.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() { navLinks.classList.remove('open'); });
  });
}

// ── 导航高亮当前页 ──
function initActiveNav() {
  var current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function(link) {
    var href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ── 回到顶部按钮 ──
function initBackToTop() {
  var btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', function() {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── 滚动淡入动画 ──
function initScrollReveal() {
  var items = document.querySelectorAll('.fade-in');
  if (!items.length) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
  items.forEach(function(el) { observer.observe(el); });
}

// ── 生成产品卡片 HTML（双语） ──
function buildProductCard(p) {
  var imgHtml = '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" style="width:100%;height:100%;object-fit:cover;">'
    + '<div class="img-placeholder-text" style="display:none;">' + p.name + '</div>';

  var nameEn = p.nameEn ? '<span class="name-en">' + p.nameEn + '</span>' : '';
  var materialEn = p.materialEn ? '<span class="mat-en">' + p.materialEn + '</span>' : '';
  var descEn = p.descEn ? '<span class="desc-en">' + p.descEn + '</span>' : '';

  return '<div class="product-card fade-in">'
    + '<div class="product-image">'
    + imgHtml
    + '</div>'
    + '<div class="product-info">'
    + '<h3>' + p.name + nameEn + '</h3>'
    + '<p class="material">' + p.material + materialEn + '</p>'
    + '<p class="desc">' + p.desc + descEn + '</p>'
    + '<div class="specs">'
    + '<span>📏 ' + p.size + '</span>'
    + '<span>⚖ ' + p.weight + '</span>'
    + '<span>🎨 ' + p.colors + '色可选</span>'
    + '</div>'
    + '</div>'
    + '</div>';
}

// ── 产品分类导航（目录页核心） ──
function initCategoryNav() {
  var categoryGrid = document.querySelector('#categoryGrid');
  if (!categoryGrid) return;

  var categorySection = document.querySelector('#categorySection');
  var productsSection = document.querySelector('#productsSection');
  var productsGrid = document.querySelector('#productsGrid');
  var breadcrumb = document.querySelector('#breadcrumb');
  var breadcrumbLabel = document.querySelector('#breadcrumbLabel');
  var breadcrumbBack = document.querySelector('#breadcrumbBack');

  // 统计每个分类的产品数量
  var countMap = {};
  PRODUCT_DATA.forEach(function(p) {
    countMap[p.category] = (countMap[p.category] || 0) + 1;
  });

  // 渲染双语分类卡片（纯文字，无图标）
  categoryGrid.innerHTML = CATEGORIES.map(function(cat) {
    var count = countMap[cat.cn] || 0;
    return '<div class="category-card fade-in" data-category="' + cat.cn + '">'
      + '<div class="cat-name">' + cat.cn + '</div>'
      + '<div class="cat-name-en">' + cat.en + '</div>'
      + '<div class="cat-count">' + count + ' 款产品</div>'
      + '</div>';
  }).join('');

  // 绑定点击
  categoryGrid.querySelectorAll('.category-card').forEach(function(card) {
    card.addEventListener('click', function() {
      showProducts(card.dataset.category);
      window.scrollTo({ top: breadcrumb.offsetTop - 80, behavior: 'smooth' });
    });
  });

  initScrollReveal();

  function showProducts(category) {
    var filtered = PRODUCT_DATA.filter(function(p) { return p.category === category; });
    productsGrid.innerHTML = filtered.map(buildProductCard).join('');
    categorySection.style.display = 'none';
    productsSection.style.display = 'block';
    breadcrumb.classList.add('visible');
    // 显示分类中英双语名称
    var catObj = CATEGORIES.find(function(c) { return c.cn === category; });
    breadcrumbLabel.textContent = catObj ? catObj.cn + ' ' + catObj.en : category;
    initScrollReveal();
  }

  breadcrumbBack.addEventListener('click', function() {
    categorySection.style.display = 'block';
    productsSection.style.display = 'none';
    breadcrumb.classList.remove('visible');
    window.scrollTo({ top: categorySection.offsetTop - 80, behavior: 'smooth' });
  });
}

// ── 关于页数字滚动 ──
function initCountUp() {
  var nums = document.querySelectorAll('.stat-item .num[data-target]');
  if (!nums.length) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = +el.dataset.target;
      var duration = 1800;
      var start = performance.now();
      function update(now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(function(el) { observer.observe(el); });
}

// ── 启动 ──
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initMobileMenu();
  initActiveNav();
  initBackToTop();
  initScrollReveal();
  initCategoryNav();
  initCountUp();
});
