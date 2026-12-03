/* LIVING TOMORROW — Firebase Authentication (email/password + Google) */
import {
  onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signInWithPopup, GoogleAuthProvider, signOut, sendPasswordResetEmail, updateProfile,
} from 'firebase/auth';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

/* Firebase web config. These values are public identifiers (not secrets), so they are
   safe in client code. VITE_* env vars override them if set (e.g. in Vercel). */
const env = import.meta.env || {};
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'AIzaSyDGMyRRKStK_-LgXmjPkECM1tChgDQ88Kc',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'farnesyl-c181f.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'farnesyl-c181f',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || 'farnesyl-c181f.firebasestorage.app',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '379448208224',
  appId: env.VITE_FIREBASE_APP_ID || '1:379448208224:web:533996db1a371db3938c05',
};

/* Never let an auth problem take the whole site down: if init fails, the site still renders. */
let auth = null;
try {
  auth = getAuth(initializeApp(firebaseConfig));
} catch (e) {
  console.error('Firebase auth failed to initialise:', e);
}

const ERRORS = {
  'auth/invalid-email': 'That email address looks invalid.',
  'auth/missing-password': 'Please enter your password.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Check your connection.',
  'auth/popup-closed-by-user': 'Sign-in was cancelled.',
  'auth/cancelled-popup-request': 'Sign-in was cancelled.',
  'auth/popup-blocked': 'Popup blocked. Allow popups and try again.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase.',
  'auth/unauthorized-domain': 'This domain is not authorised in Firebase.',
};
const msg = (e) => ERRORS[e && e.code] || 'Something went wrong. Please try again.';

export function initAuth(accent = '#C8FF4D') {
  let user = null;
  let mode = 'login'; // login | signup | reset

  /* Nav widget: a custom element with shadow DOM so the template patcher leaves it alone */
  const btnCss = `:host{display:inline-block}button{font:500 13px 'Inter Tight',sans-serif;color:#1E1A15;background:none;border:1px solid rgba(30,26,21,.28);border-radius:999px;height:38px;padding:0 16px;cursor:pointer;transition:border-color .3s,color .3s}button:hover{border-color:${accent};color:${accent}}button:focus-visible{outline:2px solid ${accent};outline-offset:3px}`;
  const widgets = new Set();
  class LtAuth extends HTMLElement {
    connectedCallback() {
      if (!this.shadowRoot) {
        const r = this.attachShadow({ mode: 'open' });
        r.innerHTML = `<style>${btnCss}</style><button type="button"></button>`;
        r.querySelector('button').addEventListener('click', () => (user ? signOut(auth) : open('login')));
      }
      widgets.add(this);
      this.render();
    }
    disconnectedCallback() { widgets.delete(this); }
    render() {
      const b = this.shadowRoot && this.shadowRoot.querySelector('button');
      if (!b) return;
      b.textContent = user ? `Sign out (${(user.displayName || user.email || 'You').split(/[\s@]/)[0]})` : 'Sign in';
      b.title = user ? 'Signed in as ' + (user.email || user.displayName) : 'Sign in or create an account';
    }
  }
  if (!customElements.get('lt-auth')) customElements.define('lt-auth', LtAuth);

  /* Modal lives on <body>, outside the patched #app tree */
  const modal = document.createElement('div');
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'lt-auth-title');
  modal.innerHTML = `
<style>
#lt-auth{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:20px;background:rgba(6,7,8,.78);backdrop-filter:blur(6px);font-family:'Inter Tight',sans-serif;color:#EDEBE6}
#lt-auth .box{width:min(420px,100%);background:#141516;border:1px solid rgba(237,235,230,.18);padding:32px;display:flex;flex-direction:column;gap:14px;position:relative}
#lt-auth h2{margin:0;font-family:'Fraunces',Georgia,serif;font-weight:300;font-size:28px;letter-spacing:-.01em}
#lt-auth label{display:flex;flex-direction:column;gap:6px;font-family:'Inter Tight',sans-serif;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#A9A69F}
#lt-auth input{font:inherit;font-size:15px;letter-spacing:0;text-transform:none;color:#EDEBE6;background:#0C0D0E;border:1px solid rgba(237,235,230,.25);padding:12px}
#lt-auth input:focus{border-color:${accent};outline:none}
#lt-auth .pri{background:${accent};color:#0C0D0E;border:0;padding:14px;font:600 14px 'Inter Tight',sans-serif;cursor:pointer}
#lt-auth .pri:disabled,#lt-auth .goog:disabled{opacity:.5;cursor:wait}
#lt-auth .goog{background:none;color:#EDEBE6;border:1px solid rgba(237,235,230,.35);padding:13px;font:500 14px 'Inter Tight',sans-serif;cursor:pointer}
#lt-auth .lnk{background:none;border:0;color:#A9A69F;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline;padding:0;text-align:left}
#lt-auth .lnk:hover{color:${accent}}
#lt-auth .x{position:absolute;top:10px;right:14px;background:none;border:0;color:#A9A69F;font-size:24px;cursor:pointer}
#lt-auth .err{color:#ff7b6b;font-size:13px}#lt-auth .ok{color:${accent};font-size:13px}
#lt-auth .row{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
</style>
<div id="lt-auth"><form class="box" novalidate>
<button type="button" class="x" aria-label="Close">&times;</button>
<h2 id="lt-auth-title"></h2>
<label data-f="name">Name<input name="name" type="text" autocomplete="name"></label>
<label>Email<input name="email" type="email" autocomplete="email" required></label>
<label data-f="pw">Password<input name="password" type="password" autocomplete="current-password" minlength="6"></label>
<div class="err" role="alert"></div><div class="ok" role="status"></div>
<button type="submit" class="pri"></button>
<button type="button" class="goog" data-f="google">Continue with Google</button>
<div class="row"><button type="button" class="lnk" data-a="toggle"></button><button type="button" class="lnk" data-a="reset" data-f="forgot">Forgot password?</button></div>
</form></div>`;
  document.body.appendChild(modal);
  const $ = (s) => modal.querySelector(s);
  const form = $('form'), overlay = $('#lt-auth');
  const show = (sel, on) => modal.querySelectorAll(sel).forEach((n) => (n.style.display = on ? '' : 'none'));
  let lastFocus = null;

  function setMode(m) {
    mode = m;
    $('#lt-auth-title').textContent = { login: 'Sign in', signup: 'Create account', reset: 'Reset password' }[m];
    $('.pri').textContent = { login: 'Sign in', signup: 'Create account', reset: 'Send reset link' }[m];
    $('[data-a=toggle]').textContent = m === 'login' ? 'New here? Create an account' : 'Back to sign in';
    show('[data-f=name]', m === 'signup');
    show('[data-f=pw]', m !== 'reset');
    show('[data-f=google]', m !== 'reset');
    show('[data-f=forgot]', m === 'login');
    form.password.autocomplete = m === 'signup' ? 'new-password' : 'current-password';
    $('.err').textContent = '';
    $('.ok').textContent = '';
  }
  function open(m) { lastFocus = document.activeElement; setMode(m); modal.hidden = false; form.email.focus(); }
  function close() { modal.hidden = true; form.reset(); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  const busy = (b) => modal.querySelectorAll('.pri,.goog').forEach((n) => (n.disabled = b));

  overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
  $('.x').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });
  $('[data-a=toggle]').addEventListener('click', () => setMode(mode === 'login' ? 'signup' : 'login'));
  $('[data-a=reset]').addEventListener('click', () => setMode('reset'));

  async function run(fn) {
    $('.err').textContent = '';
    $('.ok').textContent = '';
    busy(true);
    try { await fn(); } catch (e) { $('.err').textContent = msg(e); } finally { busy(false); }
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.email.value.trim(), pw = form.password.value, name = form.name.value.trim();
    if (!email) { $('.err').textContent = msg({ code: 'auth/invalid-email' }); return; }
    run(async () => {
      if (mode === 'reset') {
        await sendPasswordResetEmail(auth, email);
        $('.ok').textContent = 'If an account exists, a reset link has been sent.';
      } else if (mode === 'signup') {
        const c = await createUserWithEmailAndPassword(auth, email, pw);
        if (name) await updateProfile(c.user, { displayName: name });
        user = auth.currentUser;
        widgets.forEach((w) => w.render());
        close();
      } else {
        await signInWithEmailAndPassword(auth, email, pw);
        close();
      }
    });
  });
  $('.goog').addEventListener('click', () => run(async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
    close();
  }));

  if (!auth) return;
  onAuthStateChanged(auth, (u) => {
    user = u;
    widgets.forEach((w) => w.render());
    document.documentElement.toggleAttribute('data-signed-in', !!u);
    window.dispatchEvent(new CustomEvent('lt-auth', { detail: { user: u } }));
  });
}
