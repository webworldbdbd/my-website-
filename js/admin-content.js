// Admin editor for home page stats and any translated text
import { db } from './firebase-config.js';
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { translations } from './i18n.js';
import { uploadToCloudinary } from './cloudinary-config.js';

const ref = doc(db, 'siteConfig', 'main');
const box = document.createElement('div');
const field = 'w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs';
const btn = 'px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs';
box.className = 'p-4 rounded-3xl bg-slate-950 border border-slate-800 space-y-3';
box.innerHTML = `
  <h4 class="font-bold text-white text-sm">হোম পেজের সংখ্যা</h4>
  <input id="st-projectsCompleted" class="${field}" placeholder="সম্পন্ন প্রজেক্ট (যেমন 108+)">
  <input id="st-satisfiedClients" class="${field}" placeholder="সন্তুষ্ট ক্লায়েন্ট (যেমন 86+)">
  <input id="st-satisfactionRate" class="${field}" placeholder="সন্তুষ্টির হার (যেমন 100%)">
  <button type="button" id="st-save" class="${btn}">সংখ্যা সেভ করুন</button>
  <h4 class="font-bold text-white text-sm pt-3">ওয়েবসাইটের লেখা (অভিজ্ঞতা: aboutMeContent)</h4>
  <select id="tx-key" class="${field}"></select>
  <textarea id="tx-en" rows="3" class="${field}" placeholder="English"></textarea>
  <textarea id="tx-bn" rows="3" class="${field}" placeholder="বাংলা"></textarea>
  <button type="button" id="tx-save" class="${btn}">লেখা সেভ করুন</button>
  <p id="tx-msg" class="text-xs text-emerald-400" role="status"></p>`;
box.insertAdjacentHTML('beforeend', `
  <h4 class="font-bold text-white text-sm pt-3">লাইভ প্রিভিউ / প্রজেক্ট (প্রতি লাইনে: নাম | ধরন | লিংক | বিবরণ)</h4>
  <textarea id="pj" rows="6" class="${field}"></textarea>
  <button type="button" id="pj-save" class="${btn}">প্রজেক্ট সেভ করুন</button>
  <h4 class="font-bold text-white text-sm pt-3">নতুন FAQ (প্রতি লাইনে: প্রশ্ন | উত্তর)</h4>
  <textarea id="fq" rows="5" class="${field}"></textarea>
  <button type="button" id="fq-save" class="${btn}">FAQ সেভ করুন</button>
  <h4 class="font-bold text-white text-sm pt-3">সার্ভিস ডিটেইল পেজ (খালি ঘর = আগের লেখা)</h4>
  <select id="sv" class="${field}"></select>
  <input id="sv-title-en" class="${field}" placeholder="Title (English)">
  <input id="sv-title-bn" class="${field}" placeholder="নাম (বাংলা)">
  <textarea id="sv-desc-en" class="${field}" placeholder="Short description"></textarea>
  <textarea id="sv-desc-bn" class="${field}" placeholder="সংক্ষিপ্ত বিবরণ"></textarea>
  <textarea id="sv-long-en" class="${field}" placeholder="Detailed description"></textarea>
  <textarea id="sv-long-bn" class="${field}" placeholder="বিস্তারিত লেখা"></textarea>
  <input id="sv-time-en" class="${field}" placeholder="Delivery time">
  <input id="sv-time-bn" class="${field}" placeholder="ডেলিভারি সময়">
  <input id="sv-price" class="${field}" placeholder="দাম (যেমন ৳১০,০০০ থেকে)">
  <label class="block text-xs text-white"><input id="sv-hide" type="checkbox"> এই সার্ভিস তালিকা থেকে লুকান</label>
  <button type="button" id="sv-save" class="${btn}">সার্ভিস সেভ করুন</button>`);
box.insertAdjacentHTML('beforeend', `
  <h4 class="font-bold text-white text-sm pt-3">ছবি বদলান</h4>
  <select id="im-key" class="${field}"><option value="profile">প্রোফাইল ছবি</option><option value="logo">লোগো</option></select>
  <input id="im-file" type="file" accept="image/png,image/jpeg,image/webp" class="${field}">
  <button type="button" id="im-save" class="${btn}">ছবি আপলোড করুন</button>`);
box.insertAdjacentHTML('beforeend', `
  <h4 class="font-bold text-white text-sm pt-3">নতুন সার্ভিস (প্রতি লাইনে: নাম | দাম | বিবরণ)</h4>
  <textarea id="ns" rows="5" class="${field}"></textarea>
  <button type="button" id="ns-save" class="${btn}">নতুন সার্ভিস সেভ করুন</button>`);
box.insertAdjacentHTML('beforeend', `
  <h4 class="font-bold text-white text-sm pt-3">যোগাযোগের নম্বর ও লিংক</h4>
  <input id="ct-whatsapp" class="${field}" placeholder="WhatsApp (দেশের কোডসহ, 8801...)">
  <input id="ct-phone" class="${field}" placeholder="ফোন">
  <input id="ct-email" class="${field}" placeholder="ইমেইল">
  <input id="ct-facebook" class="${field}" placeholder="Facebook লিংক (https://...)">
  <button type="button" id="ct-save" class="${btn}">যোগাযোগ সেভ করুন</button>`);
box.insertAdjacentHTML('beforeend', `
  <h4 class="font-bold text-white text-sm pt-3">ওয়েবসাইটের রঙ</h4>
  <label class="block text-xs text-white">প্রথম রঙ <input id="cl-a" type="color" value="#0ea5e9"></label>
  <label class="block text-xs text-white">দ্বিতীয় রঙ <input id="cl-b" type="color" value="#6d28d9"></label>
  <button type="button" id="cl-save" class="${btn}">রঙ সেভ করুন</button>
  <button type="button" id="cl-reset" class="${btn}">আগের রঙে ফিরুন</button>
  <h4 class="font-bold text-white text-sm pt-3">মেনু</h4>
  <div id="mn-hide" class="text-xs text-white"></div>
  <textarea id="mn-links" rows="4" class="${field}" placeholder="নতুন লিংক (প্রতি লাইনে: নাম | https://...)"></textarea>
  <button type="button" id="mn-save" class="${btn}">মেনু সেভ করুন</button>`);
document.getElementById('section-content')?.appendChild(box);

const $ = (id) => box.querySelector('#' + id);
const stats = ['projectsCompleted', 'satisfiedClients', 'satisfactionRate'];
let config = {};
for (const key of Object.keys(translations.en)) $('tx-key').add(new Option(`${key}: ${String(translations.en[key]).slice(0, 30)}`, key));

function fill() {
  const key = $('tx-key').value;
  for (const lang of ['en', 'bn']) $('tx-' + lang).value = config.textOverrides?.[key]?.[lang] || translations[lang][key] || '';
}
async function save(data) {
  try {
    await setDoc(ref, data, { merge: true });
    config = (await getDoc(ref)).data();
    $('tx-msg').textContent = 'সেভ হয়েছে';
  } catch (e) { $('tx-msg').textContent = 'সেভ হয়নি: ' + e.message; }
}
$('tx-key').onchange = fill;
$('st-save').onclick = () => save({ stats: Object.fromEntries(stats.map((k) => [k, $('st-' + k).value.trim()])) });
$('tx-save').onclick = () => save({ textOverrides: { [$('tx-key').value]: { en: $('tx-en').value.trim(), bn: $('tx-bn').value.trim() } } });
const rows = (id, keys) => $(id).value.split('\n').filter((l) => l.trim()).map((l) => {
  const parts = l.split('|').map((x) => x.trim());
  return Object.fromEntries(keys.map((k, i) => [k, (i === keys.length - 1 ? parts.slice(i).join(' | ') : parts[i]) || '']));
});
const slugs = ['business', 'ecommerce', 'portfolio', 'blog', 'news', 'educational', 'social', 'webapp-saas', 'booking', 'marketplace', 'forum', 'entertainment', 'landing', 'government-ngo', 'ai-tools', 'custom'];
for (const s of slugs) $('sv').add(new Option(s, s));
function fillService() {
  const o = config.serviceOverrides?.[$('sv').value] || {};
  $('sv-price').value = config.prices?.[$('sv').value] || '';
  $('sv-hide').checked = !!config.hiddenServices?.[$('sv').value];
  for (const lang of ['en', 'bn']) {
    $('sv-title-' + lang).value = o.title?.[lang] || '';
    $('sv-desc-' + lang).value = o.shortDescription?.[lang] || '';
    $('sv-long-' + lang).value = o.detailedDescription?.[lang] || '';
    $('sv-time-' + lang).value = o.deliveryTime?.[lang] || '';
  }
}
$('sv').onchange = fillService;
$('im-save').onclick = async () => {
  const file = $('im-file').files[0];
  if (!file || file.size > 2 * 1024 * 1024) { $('tx-msg').textContent = '২ MB-এর কম একটি ছবি দিন'; return; }
  $('tx-msg').textContent = 'আপলোড হচ্ছে...';
  try {
    const res = await uploadToCloudinary(file, { folder: 'webworldbd_uploads/site' });
    await save({ images: { [$('im-key').value]: res.secure_url } });
  } catch (e) { $('tx-msg').textContent = 'আপলোড হয়নি: ' + e.message; }
};
const icons = { 'Market Koro': 'fa-store', "Student's Tool's & AI": 'fa-graduation-cap', 'Birthday Website': 'fa-cake-candles', 'Animated Heart': 'fa-heart', RunZone: 'fa-person-running' };
$('pj-save').onclick = () => {
  const list = rows('pj', ['name', 'tag', 'url', 'desc']);
  if (!list.length) return;
  const old = config.liveProjects || [];
  save({ liveProjects: list.map((p) => ({ ...p, icon: old.find((o) => o.name === p.name)?.icon || icons[p.name] || 'fa-globe' })) });
};
$('ns-save').onclick = () => save({ newServices: rows('ns', ['name', 'price', 'desc']) });
const contactKeys = ['whatsapp', 'phone', 'email', 'facebook'];
$('ct-save').onclick = () => save({ contact: Object.fromEntries(contactKeys.map((k) => [k, $('ct-' + k).value.trim()])) });
const pages = { services: 'সার্ভিস', process: 'কাজের ধাপ', 'why-choose-me': 'কেন আমি', faq: 'FAQ', contact: 'যোগাযোগ', livechat: 'লাইভ চ্যাট', 'start-project': 'প্রজেক্ট শুরু' };
for (const [page, label] of Object.entries(pages)) $('mn-hide').insertAdjacentHTML('beforeend', `<label class="block"><input type="checkbox" value="${page}"> ${label} লুকান</label>`);
$('cl-save').onclick = () => save({ colors: { a: $('cl-a').value, b: $('cl-b').value } });
$('cl-reset').onclick = () => save({ colors: { a: '', b: '' } });
$('mn-save').onclick = () => save({ hiddenPages: [...$('mn-hide').querySelectorAll('input:checked')].map((i) => i.value), menuLinks: rows('mn-links', ['name', 'url']) });
$('fq-save').onclick = () => save({ faqs: rows('fq', ['q', 'a']) });
$('sv-save').onclick = () => {
  const v = (id) => $(id).value.trim();
  save({ prices: { [$('sv').value]: v('sv-price') }, hiddenServices: { [$('sv').value]: $('sv-hide').checked }, serviceOverrides: { [$('sv').value]: { title: { en: v('sv-title-en'), bn: v('sv-title-bn') }, shortDescription: { en: v('sv-desc-en'), bn: v('sv-desc-bn') }, detailedDescription: { en: v('sv-long-en'), bn: v('sv-long-bn') }, deliveryTime: { en: v('sv-time-en'), bn: v('sv-time-bn') } } } });
};

async function currentProjects() {
  const html = await (await fetch('./index.html')).text();
  const cards = new DOMParser().parseFromString(html, 'text/html').querySelectorAll('#live-projects-container > div');
  return [...cards].map((c) => ({ name: c.querySelector('h3')?.textContent.trim(), tag: c.querySelector('span')?.textContent.trim(), url: c.querySelector('a')?.getAttribute('href'), desc: c.querySelector('p')?.textContent.trim() }));
}

getDoc(ref).then(async (s) => {
  config = s.data() || {};
  for (const k of stats) $('st-' + k).value = config.stats?.[k] || '';
  fill();
  fillService();
  $('ns').value = (config.newServices || []).map((s) => `${s.name} | ${s.price} | ${s.desc}`).join('\n');
  for (const k of contactKeys) $('ct-' + k).value = config.contact?.[k] || '';
  if (config.colors?.a) { $('cl-a').value = config.colors.a; $('cl-b').value = config.colors.b; }
  $('mn-hide').querySelectorAll('input').forEach((i) => { i.checked = !!config.hiddenPages?.includes(i.value); });
  $('mn-links').value = (config.menuLinks || []).map((l) => `${l.name} | ${l.url}`).join('\n');
  $('fq').value = (config.faqs || []).map((f) => `${f.q} | ${f.a}`).join('\n');
  const projects = config.liveProjects || await currentProjects();
  $('pj').value = projects.map((p) => [p.name, p.tag, p.url, p.desc].join(' | ')).join('\n');
}).catch((e) => { $('tx-msg').textContent = 'আগের তথ্য আনা যায়নি, পেজ রিফ্রেশ করুন: ' + e.message; box.querySelectorAll('button').forEach((b) => { b.disabled = true; }); });

// Fold each editor into its own collapsible card
for (const heading of [...box.querySelectorAll('h4')]) {
  const panel = document.createElement('details');
  panel.className = 'admin-fold';
  const title = document.createElement('summary');
  title.textContent = heading.textContent;
  panel.appendChild(title);
  while (heading.nextElementSibling && heading.nextElementSibling.tagName !== 'H4' && heading.nextElementSibling.id !== 'tx-msg') {
    panel.appendChild(heading.nextElementSibling);
  }
  heading.replaceWith(panel);
}
box.prepend($('tx-msg'));

// Shortcut to manage managers and staff
if (document.body.dataset.page === 'admin') {
  const link = Object.assign(document.createElement('a'), { href: './team.html', textContent: '👥 ম্যানেজার ও স্টাফ পরিচালনা', className: 'admin-team-link' });
  box.prepend(link);
}
