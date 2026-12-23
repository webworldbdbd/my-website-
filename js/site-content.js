// Applies admin-edited stats and text (siteConfig/main) to public pages
import { translations, applyTranslations } from './i18n.js';

export function applySiteContent(config) {
  for (const [key, value] of Object.entries(config.stats || {})) {
    const h = document.querySelector(`[data-i18n="${key}"]`)?.previousElementSibling;
    if (h && value) h.textContent = value;
  }
  for (const [key, langs] of Object.entries(config.textOverrides || {})) {
    for (const lang of ['en', 'bn']) if (langs[lang]) translations[lang][key] = langs[lang];
  }
  applyTranslations();
  for (const [name, url] of Object.entries(config.images || {})) {
    if (!/^https:\/\/res\.cloudinary\.com\//.test(url)) continue;
    const file = name === 'logo' ? 'logo.png' : 'profile.jpg';
    document.querySelectorAll(`img[src*="${file}"]`).forEach((img) => { img.src = url; });
  }
  showProjects(config.liveProjects);
  showFaqs(config.faqs || []);
  showServices(config);
  theme(config.colors);
  menu(config.hiddenPages || [], config.menuLinks || []);
  const icons = document.querySelector('.sidebar-live-list');
  if (icons && config.liveProjects?.length) {
    icons.replaceChildren();
    for (const p of config.liveProjects) {
      if (!/^https:\/\//.test(p.url || '')) continue;
      const link = node('a', '', icons, 'sidebar-live-link sidebar-card-flat sidebar-card-live');
      Object.assign(link, { href: p.url, target: '_blank', rel: 'noopener' });
      const left = node('div', '', link, 'flex items-center gap-2.5');
      const tile = node('div', '', left, 'sidebar-icon-tile');
      node('i', '', tile, `fa-solid ${/^fa-[a-z-]+$/.test(p.icon || '') ? p.icon : 'fa-globe'}`);
      node('span', p.name, left, 'sidebar-item-text');
      node('i', '', link, 'fa-solid fa-arrow-up-right-from-square text-xs text-sky-400');
    }
  }
  contact = config.contact || {};
  maintenance(config.maintenanceMode === true);
}

let contact = {};
// Rewrite contact links at click time, so menus created later are covered too
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  const digits = (contact.whatsapp || '').replace(/\D/g, '');
  if (digits && /wa\.me|api\.whatsapp\.com/.test(href)) link.href = `https://wa.me/${digits}`;
  else if (contact.phone && href.startsWith('tel:')) link.href = `tel:${contact.phone}`;
  else if (contact.email && href.startsWith('mailto:')) link.href = `mailto:${contact.email}`;
  else if (/^https:\/\//.test(contact.facebook || '') && /facebook\.com/.test(href)) link.href = contact.facebook;
}, true);

function maintenance(on) {
  const exempt = /\/(admin|team|login)(\.html)?$/.test(location.pathname);
  document.getElementById('maintenance')?.remove();
  if (!on || exempt) return;
  const cover = node('div', 'ওয়েবসাইটে কাজ চলছে। কিছুক্ষণ পর আবার আসুন।', document.body);
  cover.id = 'maintenance';
  cover.style.cssText = 'position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;background:#0b1026;color:#fff;font-weight:700';
}

function showServices({ prices = {}, hiddenServices = {}, newServices = [] }) {
  document.querySelectorAll('.svc-added').forEach((n) => n.remove());
  const cards = [...document.querySelectorAll('a[data-slug]')];
  for (const card of cards) {
    card.style.display = hiddenServices[card.dataset.slug] ? 'none' : '';
    if (prices[card.dataset.slug]) node('span', prices[card.dataset.slug], card, 'svc-added text-xs font-black text-sky-500');
  }
  const timeline = document.getElementById('timeline-value');
  const slug = new URLSearchParams(location.search).get('id');
  if (timeline && prices[slug]) node('p', `দাম: ${prices[slug]}`, timeline.parentElement, 'svc-added text-lg font-black text-sky-500');
  const main = document.querySelector('main');
  if (!cards.length || !main) return;
  for (const s of newServices) {
    const card = node('div', '', main, 'svc-added glass-card p-5 rounded-2xl space-y-2');
    node('h3', s.name, card, 'font-bold');
    node('p', s.desc, card, 'text-xs');
    node('p', s.price, card, 'font-black text-sky-500');
    node('a', 'অর্ডার করুন →', card, 'text-xs font-bold text-sky-500').href = './start-project.html';
  }
}

function node(tag, text, parent, cls = '') {
  const n = document.createElement(tag);
  n.textContent = text;
  n.className = cls;
  parent.appendChild(n);
  return n;
}

function showProjects(list) {
  const box = document.getElementById('live-projects-container');
  if (!box || !list?.length) return;
  box.replaceChildren();
  for (const p of list) {
    const card = node('div', '', box, 'glass-card p-5 rounded-2xl space-y-3');
    node('span', p.tag || '', card, 'text-[10px] font-bold uppercase text-sky-500');
    node('h3', p.name || '', card, 'font-bold');
    node('p', p.desc || '', card, 'text-xs');
    if (/^https:\/\//.test(p.url || '')) Object.assign(node('a', 'Live Preview →', card, 'text-xs font-bold text-sky-500'), { href: p.url, target: '_blank', rel: 'noopener' });
  }
}

function showFaqs(list) {
  const box = document.getElementById('faq-accordion');
  if (!box) return;
  box.querySelectorAll('.faq-custom').forEach((n) => n.remove());
  for (const f of list) {
    const item = node('details', '', box, 'faq-custom glass-card rounded-3xl p-5');
    node('summary', f.q, item, 'font-bold text-sm cursor-pointer');
    node('p', f.a, item, 'text-xs pt-3');
  }
}

function theme(colors) {
  document.getElementById('admin-theme')?.remove();
  const { a, b } = colors || {};
  if (![a, b].every((c) => /^#[0-9a-f]{6}$/i.test(c || ''))) return;
  if (document.body.dataset.page === 'admin') return;
  const gradient = `linear-gradient(135deg, ${a}, ${b})`;
  const style = node('style', `.btn-primary-gradient, .btn-auth-primary, .home-premium main h2::after { background: ${gradient} !important; }
    .site-premium main h1 { background-image: ${gradient} !important; }
    .home-premium main > section:first-of-type { background: linear-gradient(150deg, #0b1026 20%, ${b}) !important; }`, document.head);
  style.id = 'admin-theme';
}

function menu(hidden, links) {
  if (document.body.dataset.page === 'admin') return;
  document.querySelectorAll('.menu-added').forEach((n) => n.remove());
  for (const page of ['services', 'process', 'why-choose-me', 'faq', 'contact', 'livechat', 'start-project']) {
    document.querySelectorAll(`a[href*="${page}.html"]:not([data-slug])`).forEach((n) => { n.style.display = hidden.includes(page) ? 'none' : ''; });
  }
  const list = document.querySelector('.sidebar-live-list')?.closest('.sidebar-section-block');
  if (!list) return;
  for (const l of links) {
    if (!/^https:\/\//.test(l.url)) continue;
    const link = node('a', l.name, list.parentElement, 'menu-added sidebar-card-flat');
    Object.assign(link, { href: l.url, target: '_blank', rel: 'noopener' });
  }
}
