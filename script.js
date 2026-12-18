// Мобильное меню
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if (burger) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Чек-лист с прогрессом
document.querySelectorAll('.checklist').forEach(list => {
  const items = list.querySelectorAll('input[type="checkbox"]');
  const bar = list.querySelector('.progress > i');
  const counter = list.querySelector('.check-count');
  const update = () => {
    const done = [...items].filter(i => i.checked).length;
    if (bar) bar.style.width = (done / items.length * 100) + '%';
    if (counter) counter.textContent = `${done} из ${items.length}`;
  };
  items.forEach(i => i.addEventListener('change', update));
  update();
});

// Фильтры организаций
document.querySelectorAll('.filters').forEach(group => {
  const btns = group.querySelectorAll('.filter-btn');
  const target = document.querySelector(group.dataset.target);
  if (!target) return;
  const cards = target.querySelectorAll('[data-cat]');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach(c => {
        c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
});

// Плейсхолдер видео
const playBtn = document.querySelector('.play-btn');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    const wrap = playBtn.closest('.video-wrap');
    const src = wrap.dataset.video;
    if (src) {
      wrap.innerHTML = `<iframe src="${src}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    }
  });
}