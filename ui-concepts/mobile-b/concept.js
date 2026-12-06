const LOOKS = {
  lin: { name: '林夜', title: '旋梯夜色', hair: '黑长直 · 齐刘海', outfit: '黑色露肩丝绒礼服', scene: '酒店古典旋梯', score: '9.2' },
  chi: { name: '沈炽', title: '雨夜锋芒', hair: '黑长直 · 红唇', outfit: '黑色皮衣与披肩西装', scene: '雨夜都市街头', score: '9.4' },
  su: { name: '苏绾', title: '雕屏兰影', hair: '古典半盘髻', outfit: '深青描金刺绣旗袍', scene: '中式雕花木屏', score: '9.3' },
  lan: { name: '蓝汐', title: '蓝调游艇', hair: '冰蓝长直发', outfit: '宝蓝露肩缎面礼服', scene: '暮色游艇码头', score: '9.1' },
  man: { name: '顾曼', title: '羽光白宴', hair: '黑长直 · 白羽饰', outfit: '白色高领曳地礼服', scene: '暖米色休憩厅', score: '9.5' }
};
const ORDER = ['lin', 'chi', 'su', 'lan', 'man'];

function template() {
  const characters = ORDER.map(id => `
    <button class="character" type="button" data-muse="${id}" aria-label="选择${LOOKS[id].name}" aria-pressed="false">
      <img src="../assets/${id}-avatar.jpg" alt="" width="42" height="42">
      <span>${LOOKS[id].name}</span>
    </button>`).join('');
  return `
    <div class="app">
      <header class="topbar">
        <p class="brand">女神衣橱 <small>ATELIER</small></p>
        <button class="gallery-button" type="button">图鉴 109</button>
      </header>
      <nav class="characters" aria-label="选择角色">${characters}</nav>
      <main class="stage" aria-label="当前写真">
        <div class="backdrop" aria-hidden="true"></div>
        <img class="look-image" src="../assets/man-poster.jpg" alt="顾曼的当前造型" width="900" height="1600">
        <div class="stage-shade" aria-hidden="true"></div>
        <div class="look-caption">
          <span class="eyebrow look-number">N° 05 · 顾曼</span>
          <h1 class="look-title">羽光白宴</h1>
        </div>
        <div class="score-badge"><b class="score-value">9.5</b><span>造型评分</span></div>
      </main>
      <section class="console" aria-label="转盘控制台">
        <button class="drawer-toggle" type="button" aria-expanded="false" aria-controls="reelGroup" hidden>
          <span>查看穿搭详情</span><i>⌃</i>
        </button>
        <div class="machine-heading"><span>本期造型</span><small>REEL FIRST · THEN CHANGE</small></div>
        <div class="reels" id="reelGroup">
          <div class="reel"><span class="reel-label">发型</span><div class="reel-window"><span class="reel-value reel-hair"></span></div></div>
          <div class="reel"><span class="reel-label">穿搭</span><div class="reel-window"><span class="reel-value reel-outfit"></span></div></div>
          <div class="reel"><span class="reel-label">场景</span><div class="reel-window"><span class="reel-value reel-scene"></span></div></div>
        </div>
        <div class="action-row">
          <button class="scope-button" type="button"><b>全部奖池</b>109 套可切换</button>
          <button class="pull-button" type="button"><b>PULL</b><small>随机换装</small></button>
        </div>
      </section>
      <div class="result-toast" role="status" aria-live="polite"></div>
    </div>`;
}

function mountConcept(root) {
  const layout = root.dataset.layout;
  root.innerHTML = template();
  const app = root.querySelector('.app');
  let current = 'man';
  let busy = false;
  const $ = selector => root.querySelector(selector);
  const image = $('.look-image');
  const backdrop = $('.backdrop');
  const toast = $('.result-toast');
  const drawer = $('.console');
  const toggle = $('.drawer-toggle');
  if (layout === 'drawer') toggle.hidden = false;

  function select(id) {
    current = id;
    const look = LOOKS[id];
    root.querySelectorAll('.character').forEach(button => {
      const active = button.dataset.muse === id;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    image.src = `../assets/${id}-poster.jpg`;
    image.alt = `${look.name}的当前造型`;
    backdrop.style.backgroundImage = `url("../assets/${id}-poster.jpg")`;
    $('.look-title').textContent = look.title;
    $('.look-number').textContent = `N° 0${ORDER.indexOf(id) + 1} · ${look.name}`;
    $('.score-value').textContent = look.score;
    $('.reel-hair').textContent = look.hair;
    $('.reel-outfit').textContent = look.outfit;
    $('.reel-scene').textContent = look.scene;
  }

  root.querySelectorAll('.character').forEach(button => {
    button.addEventListener('click', () => select(button.dataset.muse));
  });

  toggle.addEventListener('click', () => {
    const expanded = drawer.classList.toggle('expanded');
    app.classList.toggle('drawer-open', expanded);
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.querySelector('span').textContent = expanded ? '收起穿搭详情' : '查看穿搭详情';
  });

  $('.pull-button').addEventListener('click', () => {
    if (busy) return;
    busy = true;
    const button = $('.pull-button');
    button.disabled = true;
    button.querySelector('b').textContent = '抽取中';
    const windows = root.querySelectorAll('.reel-window');
    windows.forEach(item => item.classList.add('spinning'));
    setTimeout(() => {
      const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
      select(next);
      windows.forEach(item => item.classList.remove('spinning'));
      button.disabled = false;
      button.querySelector('b').textContent = 'PULL';
      toast.textContent = `已换上 · ${LOOKS[next].title}`;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 1800);
      busy = false;
    }, 850);
  });

  $('.gallery-button').addEventListener('click', () => {
    toast.textContent = '概念演示：正式版打开 109 段图鉴';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  });

  select('man');
  app.dataset.ready = layout;
}

document.querySelectorAll('[data-concept]').forEach(mountConcept);
