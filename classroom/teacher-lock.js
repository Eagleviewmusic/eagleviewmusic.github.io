/* The teacher page's password (2026-12-07, the user: "create a password for the teacher side of this app").
   teacher.html starts locked (<html class="t-locked">: only the title and this form show) and teacher.js isn't even
   loaded until the right password is typed, so nothing of the draft is drawn before that.
   The page is a plain file on GitHub Pages, so the check happens here, in the browser: only a salted, slow hash of
   the password is in this file (PBKDF2-SHA256, 600,000 rounds), never the password itself. That keeps students
   out; it is not a vault: someone who can read this file can take the hash away and try guesses at it. What
   really guards the site is elsewhere: Publish needs the GitHub key (kept only in the teacher's browser) and the
   Inbox's password is checked by the mailbox.
   To change the password: node -e "const c=require('crypto'),s=c.randomBytes(16).toString('hex');
     console.log(s, c.pbkdf2Sync(process.argv[1], Buffer.from(s,'hex'), 600000, 32, 'sha256').toString('hex'))" 'NEW'
   and put the two values below (a computer that remembered the old one asks again).
   "Remember on this computer" keeps the hash in localStorage (otherwise sessionStorage: this tab only);
   🔒 Lock forgets it. */
(function () {
  'use strict';
  const SALT = 'fb336eec4fb89e20cccd92cac1c6d3f6';
  const HASH = '6c49542d286ad8e633c7d9050aa196fcd6edf86eb65b096dc8c2b439da1f0891';
  const ROUNDS = 600000;
  const KEY = 'classroom_teacher_unlock_v1';
  const $ = s => document.querySelector(s);
  const form = $('#t-lock'), msg = $('#t-lock-msg');

  const read = () => { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const forget = () => { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) { /* fine */ } };
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  async function derive(pw) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
    const salt = new Uint8Array(SALT.match(/../g).map(h => parseInt(h, 16)));
    return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ROUNDS }, base, 256));
  }

  let started = false;
  function unlock() {
    if (started) return;
    started = true;
    form.hidden = true;
    document.documentElement.classList.remove('t-locked');
    const s = document.createElement('script');       // the teacher page itself, only now
    s.src = 'teacher.js?v=stats1';
    document.body.appendChild(s);
  }

  $('#t-lock-btn').addEventListener('click', () => { forget(); location.reload(); });

  if (read() === HASH) { unlock(); return; }
  if (!window.crypto || !crypto.subtle) {               // only an http:// copy (the site and localhost are fine)
    form.hidden = false;
    msg.textContent = 'This browser can’t check the password on this address. Open the page from https://eagleviewmusic.com.';
    return;
  }
  form.hidden = false;
  form.pw.focus();
  let checking = false;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (checking) return;
    const pw = form.pw.value;
    if (!pw) { msg.textContent = 'Type the password.'; form.pw.focus(); return; }
    checking = true;
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; msg.textContent = 'Checking…';
    let ok = false;
    try { ok = (await derive(pw)) === HASH; } catch (err) { ok = false; }
    checking = false; btn.disabled = false;
    if (!ok) { msg.textContent = 'That’s not the password.'; form.pw.select(); return; }
    try { (form.remember.checked ? localStorage : sessionStorage).setItem(KEY, HASH); } catch (err) { /* this visit only */ }
    form.pw.value = ''; msg.textContent = '';
    unlock();
  });
})();
