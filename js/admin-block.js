// Admin only: block or unblock a user by email
import { db } from './firebase-config.js';
import { collection, query, where, getDocs, doc, setDoc, deleteDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const panel = document.createElement('details');
panel.className = 'admin-fold';
panel.innerHTML = `<summary>ইউজার ব্লক / আনব্লক</summary>
  <input type="email" placeholder="ইউজারের ইমেইল" class="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs">
  <button type="button" data-act="block" class="px-4 py-2 rounded-xl bg-red-600 text-white font-bold text-xs">ব্লক করুন</button>
  <button type="button" data-act="unblock" class="px-4 py-2 rounded-xl bg-slate-700 text-white font-bold text-xs">আনব্লক করুন</button>
  <button type="button" data-act="delete" class="px-4 py-2 rounded-xl bg-red-800 text-white font-bold text-xs">ইউজার ডিলিট করুন</button>
  <p role="status" class="text-xs text-emerald-400"></p>`;
document.getElementById('section-content')?.appendChild(panel);
const input = panel.querySelector('input');
const msg = panel.querySelector('p');

panel.querySelectorAll('button').forEach((button) => {
  button.onclick = async () => {
    const email = input.value.trim();
    const block = button.dataset.act === 'block';
    const remove = button.dataset.act === 'delete';
    if (!email || !confirm(`${email}: ${button.textContent}? ${remove ? 'তথ্য আর ফেরত আসবে না।' : ''}`)) return;
    try {
      const found = await getDocs(query(collection(db, 'users'), where('email', '==', email)));
      if (found.empty) { msg.textContent = 'এই ইমেইলে ইউজার পাওয়া যায়নি'; return; }
      for (const user of found.docs) {
        const ref = doc(db, 'blocked', user.id);
        if (remove) {
          await setDoc(ref, { email, at: serverTimestamp() });
          const messages = await getDocs(collection(db, 'chats', user.id, 'messages'));
          for (const m of messages.docs) await deleteDoc(m.ref);
          await deleteDoc(doc(db, 'chats', user.id));
          const names = await getDocs(query(collection(db, 'usernames'), where('uid', '==', user.id)));
          for (const n of names.docs) await deleteDoc(n.ref);
          await deleteDoc(user.ref);
        }
        else if (block) await setDoc(ref, { email, at: serverTimestamp() });
        else await deleteDoc(ref);
      }
      msg.textContent = remove ? 'তথ্য মুছেছে। এবার Firebase Console → Authentication থেকে অ্যাকাউন্টটি ডিলিট করুন।' : block ? 'ব্লক হয়েছে' : 'আনব্লক হয়েছে';
    } catch (e) { msg.textContent = 'হয়নি: ' + e.message; }
  };
});
