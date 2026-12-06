import { getLinks } from './data/links.js';

const ALL = 'הכול';
const CATEGORY_ORDER = ['לימוד', 'כלים', 'קהילה', 'אישי'];
const COPIED_MS = 2000;

const state = {
  links: [],
  query: '',
  category: ALL,
};

const els = {
  search: document.getElementById('search'),
  filters: document.getElementById('filters'),
  list: document.getElementById('links'),
  status: document.getElementById('status'),
  themeToggle: document.getElementById('theme-toggle'),
};

/* ---------- Theme ---------- */

function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  els.themeToggle.setAttribute('aria-pressed', String(isDark));
  els.themeToggle.textContent = isDark ? 'מצב בהיר' : 'מצב כהה';
}

function initTheme() {
  applyTheme(currentTheme());
  els.themeToggle.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage unavailable (e.g. private mode): the theme still applies for this visit.
    }
  });
}

/* ---------- Filters ---------- */

function getCategories(links) {
  const present = new Set(links.map((l) => l.category));
  const ordered = CATEGORY_ORDER.filter((c) => present.has(c));
  const extra = [...present].filter((c) => !CATEGORY_ORDER.includes(c));
  return [ALL, ...ordered, ...extra];
}

function renderFilters() {
  els.filters.replaceChildren(
    ...getCategories(state.links).map((category) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn';
      btn.textContent = category;
      btn.dataset.category = category;
      btn.setAttribute('aria-pressed', String(category === state.category));
      return btn;
    }),
  );
}

function updateFilterButtons() {
  for (const btn of els.filters.querySelectorAll('.filter-btn')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.category === state.category));
  }
}

function filteredLinks() {
  const q = state.query.trim().toLocaleLowerCase();
  return state.links.filter((link) => {
    if (state.category !== ALL && link.category !== state.category) return false;
    if (!q) return true;
    return (
      link.title.toLocaleLowerCase().includes(q) ||
      link.description.toLocaleLowerCase().includes(q)
    );
  });
}

/* ---------- Copy ---------- */

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.append(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  if (!ok) throw new Error('copy failed');
}

const copyTimers = new WeakMap();

async function handleCopy(btn, url) {
  try {
    await copyText(url);
    btn.textContent = 'הועתק';
    btn.classList.add('copied');
  } catch {
    btn.textContent = 'ההעתקה נכשלה';
  }
  clearTimeout(copyTimers.get(btn));
  copyTimers.set(
    btn,
    setTimeout(() => {
      btn.textContent = 'העתקה';
      btn.classList.remove('copied');
    }, COPIED_MS),
  );
}

/* ---------- Cards ---------- */

function createCard(link) {
  const li = document.createElement('li');
  li.className = 'card';

  const title = document.createElement('h2');
  title.className = 'card-title';
  const a = document.createElement('a');
  a.href = link.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = link.title;
  title.append(a);

  const chip = document.createElement('span');
  chip.className = 'chip';
  chip.textContent = link.category;

  const desc = document.createElement('p');
  desc.className = 'card-desc';
  desc.textContent = link.description;

  const url = document.createElement('p');
  url.className = 'card-url';
  url.textContent = link.url;

  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'copy-btn';
  copy.textContent = 'העתקה';
  copy.setAttribute('aria-label', `העתקת הקישור ${link.title}`);
  copy.addEventListener('click', () => handleCopy(copy, link.url));

  li.append(title, chip, desc, url, copy);
  return li;
}

function showStatus(message) {
  els.status.textContent = message;
  els.status.hidden = !message;
}

function renderLinks() {
  const links = filteredLinks();
  els.list.replaceChildren(...links.map(createCard));
  showStatus(links.length ? '' : 'לא נמצאו קישורים');
}

/* ---------- Init ---------- */

async function init() {
  initTheme();

  els.search.addEventListener('input', () => {
    state.query = els.search.value;
    renderLinks();
  });

  els.filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.category = btn.dataset.category;
    updateFilterButtons();
    renderLinks();
  });

  showStatus('טוען…');
  try {
    state.links = await getLinks();
  } catch (err) {
    console.error(err);
    showStatus('לא הצלחנו לטעון את הקישורים');
    return;
  }
  renderFilters();
  renderLinks();
}

init();
