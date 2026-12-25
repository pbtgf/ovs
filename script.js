// ============================================================
//  script.js — единый файл без дублей
// ============================================================

// ---------- 1. Мобильное меню ----------
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// ---------- 2. Чек-лист с прогрессом ----------
document.querySelectorAll('.checklist').forEach(list => {
  const items = list.querySelectorAll('input[type="checkbox"]');
  const bar = list.querySelector('.progress > i');
  const counter = list.querySelector('.check-count');
  if (!items.length) return;

  const update = () => {
    const done = [...items].filter(i => i.checked).length;
    if (bar) bar.style.width = (done / items.length * 100) + '%';
    if (counter) counter.textContent = `${done} из ${items.length}`;
  };
  items.forEach(i => i.addEventListener('change', update));
  update();
});

// ---------- 3. Фильтры организаций + сноски «Образование» ----------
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

      const notes = document.getElementById('eduNotes');
      if (notes) notes.style.display = (cat === 'edu') ? 'block' : 'none';
    });
  });
});

// ---------- 4. Плейсхолдер видео (если используется) ----------
const playBtn = document.querySelector('.play-btn');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    const wrap = playBtn.closest('.video-wrap');
    const src = wrap && wrap.dataset.video;
    if (src) {
      wrap.innerHTML = `<iframe src="${src}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    }
  });
}

// ---------- 5. Меню «Ещё» (один обработчик) ----------
document.querySelectorAll('.nav-more').forEach(more => {
  const btn = more.querySelector('.more-btn');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = more.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    document.querySelectorAll('.nav-more.open').forEach(other => {
      if (other !== more) {
        other.classList.remove('open');
        const b = other.querySelector('.more-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-more')) {
    document.querySelectorAll('.nav-more.open').forEach(m => {
      m.classList.remove('open');
      const b = m.querySelector('.more-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.nav-more.open').forEach(m => {
      m.classList.remove('open');
      const b = m.querySelector('.more-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
});

// ---------- 6. Автоматический год в подвале ----------
document.querySelectorAll('.year').forEach(el => {
  el.textContent = new Date().getFullYear();
});