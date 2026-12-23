import { auth, db } from './firebase-config.js';
import { ADMIN_CONFIG } from './admin-config.js';
import { initializeApp, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, doc, getDoc, setDoc, updateDoc, addDoc, onSnapshot, query, orderBy, serverTimestamp, increment } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const $ = (id) => document.getElementById(id);
const say = (t) => { $('msg').textContent = t; };
const rolesRef = doc(db, 'team', 'roles');
const run = (fn) => async () => { try { say(''); await fn(); } catch (e) { say('হয়নি: ' + (e.code || e.message)); } };
const LABELS = { chat: 'চ্যাট ও উত্তর', orders: 'নতুন অর্ডার নেওয়া', status: 'প্রজেক্টের অবস্থা বদল', content: 'ওয়েবসাইট বদল (ম্যানেজার)', control: 'সাইট ও চ্যাট নিয়ন্ত্রণ (ম্যানেজার)' };
let allowed = {};
let roles = { managers: {}, staff: {} }, chatId = null, stopThread = null, stops = [];

function el(tag, text, parent) {
  const n = document.createElement(tag);
  n.textContent = text;
  if (tag === 'div') n.className = 'card';
  parent.appendChild(n);
  return n;
}

$('in').onclick = run(() => signInWithEmailAndPassword(auth, $('email').value.trim(), $('pass').value));
$('out').onclick = () => signOut(auth).then(() => location.reload());

onAuthStateChanged(auth, run(async () => {
  const user = auth.currentUser;
  if (!user) return;
  const owner = user.uid === ADMIN_CONFIG.uid;
  let snap;
  try { snap = await getDoc(rolesRef); }
  catch { return say('আপনার এই প্যানেলে অনুমতি নেই'); }
  roles = { managers: {}, staff: {}, ...snap.data() };
  const manager = user.uid in roles.managers;
  if (!owner && !manager && !(user.uid in roles.staff)) return say('আপনার এই প্যানেলে অনুমতি নেই');
  if (!user.emailVerified) return say('আগে ইমেইলে পাঠানো লিংক দিয়ে ভেরিফাই করুন');
  $('login').hidden = true;
  $('app').hidden = false;
  if (owner) { $('owner').hidden = false; if (!snap.exists()) await setDoc(rolesRef, roles); showMembers(); }
  const role = manager ? 'ম্যানেজার' : 'স্টাফ';
  const mine = owner ? {} : roles.perms?.[user.uid] || {};
  for (const k of Object.keys(LABELS)) allowed[k] = mine[k] !== false;
  if (!owner) {
    const info = roles.info?.[user.uid] || {};
    $('profile').hidden = false;
    for (const line of [`নাম: ${info.name || user.email}`, `পদ: ${role}`, `আপনার কাজ: ${info.task || 'এখনো দেওয়া হয়নি'}`]) el('p', line, $('profile'));
  }
  const control = owner || (manager && allowed.control);
  $('chatControl').hidden = !control;
  if (control) {
    $('control').hidden = false;
    const site = doc(db, 'siteConfig', 'main');
    $('maint').checked = (await getDoc(site)).data()?.maintenanceMode === true;
    $('maint').onchange = run(async () => {
      if (!confirm($('maint').checked ? 'সাইট বন্ধ দেখাবেন?' : 'সাইট চালু করবেন?')) { $('maint').checked = !$('maint').checked; return; }
      await setDoc(site, { maintenanceMode: $('maint').checked }, { merge: true });
    });
  }
  $('stats').hidden = false;
  $('sec-chat').hidden = !allowed.chat;
  $('sec-projects').hidden = !(allowed.orders || allowed.status);
  $('newOrder').hidden = !allowed.orders;
  if (owner || (manager && allowed.content)) { $('section-content').hidden = false; await import('./admin-content.js'); }
  watch();
}));

function showMembers() {
  $('members').replaceChildren();
  for (const role of ['managers', 'staff']) {
    for (const [uid, email] of Object.entries(roles[role])) {
      const row = el('div', `${role === 'managers' ? 'ম্যানেজার' : 'স্টাফ'}: ${email}`, $('members'));
      const info = roles.info?.[uid] || {};
      const name = el('input', '', row), task = el('input', '', row);
      name.value = info.name || ''; name.placeholder = 'নাম';
      task.value = info.task || ''; task.placeholder = 'কী কাজ দিলেন';
      const boxes = {};
      for (const [k, label] of Object.entries(LABELS)) {
        if ((k === 'content' || k === 'control') && role !== 'managers') continue;
        const wrap = el('label', label + ' ', row);
        wrap.style.display = 'block';
        const box = el('input', '', wrap);
        box.type = 'checkbox'; box.style.width = 'auto';
        box.checked = roles.perms?.[uid]?.[k] !== false;
        boxes[k] = box;
      }
      el('button', 'সেভ করুন', row).onclick = run(async () => {
        roles.info = { ...roles.info, [uid]: { name: name.value.trim(), task: task.value.trim() } };
        roles.perms = { ...roles.perms, [uid]: Object.fromEntries(Object.entries(boxes).map(([k, b]) => [k, b.checked])) };
        await setDoc(rolesRef, roles);
        say('সেভ হয়েছে');
      });
      el('button', 'বাদ দিন', row).onclick = run(async () => {
        if (!confirm(email + ' কে বাদ দেবেন?')) return;
        delete roles[role][uid];
        await setDoc(rolesRef, roles);
        showMembers();
      });
    }
  }
}

$('add').onclick = run(async () => {
  const email = $('nEmail').value.trim(), pass = $('nPass').value, role = $('nRole').value;
  if (pass.length < 8) return say('পাসওয়ার্ড কমপক্ষে ৮ অক্ষর দিন');
  if (role === 'managers' && Object.keys(roles.managers).length >= 3) return say('৩ জন ম্যানেজার আগেই আছে');
  // separate app instance so the admin stays logged in
  window.teamAuth ||= getAuth(initializeApp(getApp().options, 'team'));
  let cred;
  try { cred = await createUserWithEmailAndPassword(window.teamAuth, email, pass); }
  catch (e) {
    if (e.code !== 'auth/email-already-in-use') throw e;
    cred = await signInWithEmailAndPassword(window.teamAuth, email, pass);
  }
  if (!cred.user.emailVerified) await sendEmailVerification(cred.user);
  await signOut(window.teamAuth);
  delete roles.managers[cred.user.uid];
  delete roles.staff[cred.user.uid];
  roles[role][cred.user.uid] = email;
  await setDoc(rolesRef, roles);
  showMembers();
  say('যোগ হয়েছে। ইমেইল ভেরিফাই করতে বলুন।');
});

function watch() {
  stops.forEach((s) => s());
  const fail = (e) => say('তথ্য আনা যায়নি: ' + e.code);
  stops = [];
  if (allowed.chat) stops.push(
    onSnapshot(query(collection(db, 'chats'), orderBy('lastMessageAt', 'desc')), (s) => {
      counts.chats = `চ্যাট: ${s.size}`; showStats();
      $('chats').replaceChildren();
      s.forEach((d) => {
        const c = d.data();
        el('div', `${c.userName || 'User'}: ${c.lastMessage || ''}${c.unreadForAdmin ? ' (নতুন)' : ''}`, $('chats')).onclick = () => openChat(d.id, c.userName);
      });
    }, fail)
  );
  if (allowed.orders || allowed.status) stops.push(
    onSnapshot(query(collection(db, 'projectRequests'), orderBy('createdAt', 'desc')), (s) => {
      counts.projects = `প্রজেক্ট: ${s.size} (নতুন ${s.docs.filter((d) => d.data().status === 'new').length})`; showStats();
      $('projects').replaceChildren();
      s.forEach((d) => {
        const p = d.data();
        const card = el('div', `${p.name} | ${p.mobile} | ${p.category} | ${p.requirements}`, $('projects'));
        const sel = el('select', '', card);
        for (const v of [...new Set([p.status, 'new', 'contacted', 'in_progress', 'completed', 'rejected'])]) sel.add(new Option(v, v));
        sel.value = p.status;
        sel.disabled = !allowed.status;
        sel.onchange = run(() => updateDoc(d.ref, { status: sel.value, updatedAt: serverTimestamp() }));
      });
    }, fail)
  );
}

function openChat(id, name) {
  chatId = id;
  $('thread').hidden = false;
  $('who').textContent = name || 'User';
  stopThread?.();
  stopThread = onSnapshot(query(collection(db, 'chats', id, 'messages'), orderBy('createdAt')), (s) => {
    $('messages').replaceChildren();
    s.forEach((d) => {
      const m = d.data();
      if (m.deleted) return;
      const row = el('div', `${m.sender === 'admin' ? 'টিম' : 'ইউজার'}: ${m.text || m.fileName || ''}`, $('messages'));
      if (/^https:/.test(m.fileUrl || '')) Object.assign(el('a', ' ফাইল খুলুন', row), { href: m.fileUrl, target: '_blank', rel: 'noopener' });
    });
  });
  updateDoc(doc(db, 'chats', id), { unreadForAdmin: 0 }).catch(() => {});
}

$('send').onclick = run(async () => {
  const text = $('reply').value.trim();
  if (!text || !chatId) return;
  await addDoc(collection(db, 'chats', chatId, 'messages'), { sender: 'admin', senderRole: 'admin', senderId: auth.currentUser.uid, conversationId: chatId, text, type: 'text', createdAt: serverTimestamp(), deliveredAt: new Date().toISOString(), readAt: null, deleted: false, edited: false });
  await updateDoc(doc(db, 'chats', chatId), { lastMessage: text, lastMessageAt: new Date().toISOString(), lastSender: 'admin', unreadForUser: increment(1) });
  $('reply').value = '';
});

$('order').onclick = run(async () => {
  const name = $('oName').value.trim(), mobile = $('oMobile').value.trim();
  if (!name || !mobile) return say('নাম ও মোবাইল দিন');
  const id = 'T-' + Date.now();
  await setDoc(doc(db, 'projectRequests', id), { requestId: id, name, mobile, category: $('oCat').value.trim(), requirements: $('oReq').value.trim(), userId: auth.currentUser.uid, status: 'new', seenByAdmin: false, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), source: 'team' });
  ['oName', 'oMobile', 'oCat', 'oReq'].forEach((i) => { $(i).value = ''; });
  say('অর্ডার সেভ হয়েছে');
});

const counts = {};
function showStats() { $('stats').textContent = Object.values(counts).join(' • '); }

for (const [id, field] of [['chatClose', 'status'], ['chatBlock', 'blocked']]) {
  $(id).onclick = run(async () => {
    if (!chatId) return;
    const ref = doc(db, 'chats', chatId);
    const chat = (await getDoc(ref)).data() || {};
    const value = field === 'blocked' ? !chat.blocked : chat.status === 'closed' ? 'open' : 'closed';
    if (!confirm('নিশ্চিত?')) return;
    await updateDoc(ref, { [field]: value });
    say(field === 'blocked' ? (value ? 'ব্লক হয়েছে' : 'আনব্লক হয়েছে') : (value === 'closed' ? 'চ্যাট বন্ধ হয়েছে' : 'চ্যাট খোলা হয়েছে'));
  });
}
