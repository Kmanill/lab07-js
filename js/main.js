// =============================================
// ІНІЦІАЛІЗАЦІЯ — запускається після завантаження DOM
// =============================================
document.addEventListener('DOMContentLoaded', init);

function init() {
  initFooterYear();    // завдання 5
  initActiveNav();     // завдання 2
  initMenuToggle();    // завдання 3
  initThemeToggle();   // завдання 4
  initBackToTop();     // завдання 5
  initAccordion();     // завдання 6
  initFilters();       // завдання 7
  initTableSearch();   // завдання 7 (пошук)
  initModal();         // завдання 8
}

// =============================================
// 5а. Динамічний рік у footer
// =============================================
function initFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// =============================================
// 2. Підсвічування активного пункту навігації
// Одна функція — працює на всіх сторінках
// =============================================
function initActiveNav() {
  const links = document.querySelectorAll('.nav-link[data-page]');
  if (!links.length) return;

  // визначаємо ключове слово поточної сторінки з pathname
  const path = window.location.pathname.toLowerCase();
  let currentPage = 'index';
  if (path.includes('about'))   currentPage = 'about';
  if (path.includes('contact')) currentPage = 'contact';

  links.forEach(link => {
    link.classList.toggle('is-active', link.dataset.page === currentPage);
  });
}

// =============================================
// 3. Мобільне меню (бургер)
// =============================================
function initMenuToggle() {
  const btn  = document.getElementById('burger-btn');
  const nav  = document.getElementById('site-nav');
  const list = document.getElementById('nav-list');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    btn.classList.toggle('is-open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  // закриваємо меню при кліку на пункт (зручно на мобільному)
  list?.addEventListener('click', e => {
    if (e.target.classList.contains('nav-link')) {
      nav.classList.remove('is-open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

// =============================================
// 4. Перемикач темної/світлої теми + localStorage
// =============================================
function initThemeToggle() {
  const btn  = document.getElementById('theme-toggle');
  const body = document.body;
  if (!btn) return;

  // відновлюємо збережену тему
  const saved = localStorage.getItem('siteTheme');
  if (saved === 'dark') applyDark(true);

  btn.addEventListener('click', () => {
    const isDark = body.classList.toggle('theme-dark');
    localStorage.setItem('siteTheme', isDark ? 'dark' : 'light');
    applyDark(isDark);
  });

  function applyDark(on) {
    body.classList.toggle('theme-dark', on);
    btn.textContent = on ? '☀️' : '🌙';
    btn.setAttribute('aria-label', on ? 'Увімкнути світлу тему' : 'Увімкнути темну тему');
  }
}

// =============================================
// 5б. Кнопка "вгору" — з'являється після прокручення
// =============================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.hidden = window.scrollY < 300;
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =============================================
// 6. Акордеон
// =============================================
function initAccordion() {
  const accordion = document.getElementById('accordion');
  if (!accordion) return;

  accordion.addEventListener('click', e => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;

    const item   = trigger.closest('.accordion-item');
    const body   = item.querySelector('.accordion-body');
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';

    // закриваємо всі відкриті елементи
    accordion.querySelectorAll('.accordion-trigger[aria-expanded="true"]').forEach(t => {
      t.setAttribute('aria-expanded', 'false');
      t.closest('.accordion-item').querySelector('.accordion-body').hidden = true;
    });

    // відкриваємо поточний, якщо він був закритий
    if (!isOpen) {
      trigger.setAttribute('aria-expanded', 'true');
      body.hidden = false;
    }
  });
}

// =============================================
// 7а. Фільтрація карток за категорією
// =============================================
function initFilters() {
  const filterBtns = document.getElementById('filter-btns');
  const cards      = document.querySelectorAll('.skill-card');
  if (!filterBtns || !cards.length) return;

  filterBtns.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    // оновлюємо активну кнопку
    filterBtns.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
}

// =============================================
// 7б. Пошук по рядках таблиці в реальному часі
// =============================================
function initTableSearch() {
  const input    = document.getElementById('table-search');
  const tbody    = document.getElementById('schedule-tbody');
  const noResult = document.getElementById('no-results');
  if (!input || !tbody) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    const rows  = tbody.querySelectorAll('tr');
    let visible = 0;

    rows.forEach(row => {
      const match = row.textContent.toLowerCase().includes(query);
      row.hidden  = !match;
      if (match) visible++;
    });

    if (noResult) noResult.hidden = visible > 0;
  });
}

// =============================================
// 8. Модальне вікно для зображення
// =============================================
function initModal() {
  const trigger = document.getElementById('hero-image');
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');
  if (!trigger || !overlay) return;

  function openModal() {
    overlay.hidden = false;
    document.body.style.overflow = 'hidden'; // блокуємо скрол під модалкою
    closeBtn?.focus();
  }

  function closeModal() {
    overlay.hidden = true;
    document.body.style.overflow = '';
    trigger.focus();
  }

  trigger.addEventListener('click', openModal);
  // відкриття клавіатурою (Enter/Space)
  trigger.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
  });

  closeBtn?.addEventListener('click', closeModal);

  // клік на overlay (поза контентом) закриває модалку
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  // закриття клавішею Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !overlay.hidden) closeModal();
  });
}
