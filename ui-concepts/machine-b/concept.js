const LOOKS = {
  lin: { name: '林夜', title: '旋梯夜色', hair: '黑长直 · 齐刘海', outfit: '黑色露肩丝绒礼服', scene: '酒店古典旋梯', score: '9.2', grade: 'SSR' },
  chi: { name: '沈炽', title: '雨夜锋芒', hair: '黑长直 · 红唇', outfit: '黑色皮衣与披肩西装', scene: '雨夜都市街头', score: '9.4', grade: 'SSR' },
  su: { name: '苏绾', title: '雕屏兰影', hair: '古典半盘髻', outfit: '深青描金刺绣旗袍', scene: '中式雕花木屏', score: '9.3', grade: 'SSR' },
  lan: { name: '蓝汐', title: '蓝调游艇', hair: '冰蓝长直发', outfit: '宝蓝露肩缎面礼服', scene: '暮色游艇码头', score: '9.1', grade: 'SR' },
  man: { name: '顾曼', title: '羽光白宴', hair: '黑长直 · 白羽饰', outfit: '白色高领曳地礼服', scene: '暖米色休憩厅', score: '9.5', grade: 'SSR' }
};
const ORDER = ['lin', 'chi', 'su', 'lan', 'man'];

function template() {
  const characters = ORDER.map(id => `
    <button class="character" type="button" data-muse="${id}" aria-label="选择${LOOKS[id].name}" aria-pressed="false">
      <img src="../assets/${id}-avatar.jpg" alt="" width="40" height="40"><span>${LOOKS[id].name}</span>
    </button>`).join('');
  return `
    <div class="machine">
      <div class="machine-bottom-screws" aria-hidden="true"></div>
      <header class="topbar"><p class="brand">女神衣橱 <small>ATELIER</small></p><button class="gallery-button" type="button">图鉴 109</button></header>
      <nav class="character-bank" aria-label="选择角色">${characters}</nav>
      <div class="stage-frame">
        <main class="stage" aria-label="当前写真">
          <div class="backdrop" aria-hidden="true"></div>
          <img class="look-image" src="../assets/man-poster.jpg" alt="顾曼的当前造型" width="900" height="1600">
          <div class="stage-shade" aria-hidden="true"></div>
          <div class="look-plaque"><small class="look-number">LOOK N°05 · 顾曼</small><strong class="look-title">羽光白宴</strong></div>
        </main>
      </div>
      <div class="machine-middle">
        <div class="rating-plaque" aria-label="造型评分"><span class="rating-label">RATING<i>评分</i></span><b class="rating-value">9.5</b><span class="rating-grade">SSR</span></div>
        <div class="reel-bank">
          <div class="reel-unit"><span class="reel-name">HAIR 发型</span><div class="port-shell"><div class="port-glass"><img class="port-image hair" src="../assets/man-avatar.jpg" alt=""></div></div><div class="reel-result reel-hair"></div></div>
          <div class="reel-unit"><span class="reel-name">OUTFIT 穿搭</span><div class="port-shell"><div class="port-glass"><img class="port-image outfit" src="../assets/man-poster.jpg" alt=""></div></div><div class="reel-result reel-outfit"></div></div>
          <div class="reel-unit"><span class="reel-name">SCENE 场景</span><div class="port-shell"><div class="port-glass"><img class="port-image scene" src="../assets/man-poster.jpg" alt=""></div></div><div class="reel-result reel-scene"></div></div>
        </div>
      </div>
      <footer class="pull-deck">
        <button class="pull-button" type="button"><b>PULL</b><small>开启本期造型</small></button>
        <button class="scope-button" type="button"><b>全部奖池 · 109 段</b>　切换当前角色奖池</button>
      </footer>
      <div class="result-toast" role="status" aria-live="polite"></div>
    </div>`;
}

function mountConcept(root) {
  root.innerHTML = template();
  let current = 'man';
  let busy = false;
  const $ = selector => root.querySelector(selector);
  const image = $('.look-image');
  const backdrop = $('.backdrop');
  const toast = $('.result-toast');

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
    $('.look-number').textContent = `LOOK N°0${ORDER.indexOf(id) + 1} · ${look.name}`;
    $('.rating-value').textContent = look.score;
    $('.rating-grade').textContent = look.grade;
    $('.reel-hair').textContent = look.hair;
    $('.reel-outfit').textContent = look.outfit;
    $('.reel-scene').textContent = look.scene;
    $('.port-image.hair').src = `../assets/${id}-avatar.jpg`;
    $('.port-image.outfit').src = `../assets/${id}-poster.jpg`;
    $('.port-image.scene').src = `../assets/${id}-poster.jpg`;
  }

  root.querySelectorAll('.character').forEach(button => button.addEventListener('click', () => select(button.dataset.muse)));
  $('.pull-button').addEventListener('click', () => {
    if (busy) return;
    busy = true;
    const button = $('.pull-button');
    button.disabled = true;
    button.querySelector('b').textContent = 'ROLL';
    root.querySelectorAll('.port-glass').forEach(item => item.classList.add('spinning'));
    setTimeout(() => {
      const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
      select(next);
      root.querySelectorAll('.spinning').forEach(item => item.classList.remove('spinning'));
      button.disabled = false;
      button.querySelector('b').textContent = 'PULL';
      toast.textContent = `穿搭已落定 · ${LOOKS[next].title}`;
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
  root.dataset.ready = 'true';
}
document.querySelectorAll('[data-concept]').forEach(mountConcept);
