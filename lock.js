/**
 * NEON SERVE — SITE LOCK
 * Password: 9376456828
 * Contacts : 6356352818 | 8780655498
 *
 * Drop this script (and lock.css) into every HTML page.
 * The unlock state is stored in sessionStorage so users
 * don't have to re-enter the password on every navigation
 * during the same browser session.
 */
(function () {
  'use strict';

  const PASSWORD    = '9376456828';
  const SESSION_KEY = 'ns_unlocked';

  /* ---- already unlocked this session? ---- */
  if (sessionStorage.getItem(SESSION_KEY) === 'yes') return;

  /* ---- inject overlay HTML ---- */
  const overlay = document.createElement('div');
  overlay.id = 'ns-lock-overlay';
  overlay.innerHTML = `
    <div class="ns-lock-orb"></div>
    <div class="ns-lock-orb"></div>
    <div class="ns-lock-orb"></div>

    <div id="ns-lock-card">
      <div style="text-align:center;">
        <div id="ns-lock-badge"><span class="dot"></span> Under Construction</div>
      </div>

      <div id="ns-lock-icon">🔒</div>

      <h1 id="ns-lock-title">Something Extraordinary is Coming</h1>
      <p id="ns-lock-sub">
        We are quietly building an experience that will change everything.<br>
        <strong>NEON SERVE</strong> drops in exactly 1 year. The countdown has begun.
      </p>

      <div class="ns-divider"></div>

      <form id="ns-lock-form" autocomplete="off">
        <label for="ns-lock-pass">🔑 EARLY ACCESS PASSWORD</label>
        <div id="ns-lock-input-wrap">
          <input
            id="ns-lock-pass"
            type="password"
            placeholder="Enter password to continue…"
            maxlength="30"
            autofocus
            spellcheck="false"
          />
          <button type="button" id="ns-lock-toggle" aria-label="Toggle visibility">👁</button>
        </div>
        <div id="ns-lock-error"></div>
        <button type="submit" id="ns-lock-btn">Unlock &nbsp;→</button>
      </form>

      <div id="ns-lock-contact">
        <p>For further queries, contact us:</p>
        <div class="ns-phones">
          <a href="tel:6356352818">📞 6356352818</a>
          <a href="tel:8780655498">📞 8780655498</a>
        </div>
      </div>
    </div>
  `;

  /* ---- inject CSS link if not already present ---- */
  if (!document.getElementById('ns-lock-css')) {
    const link = document.createElement('link');
    link.id   = 'ns-lock-css';
    link.rel  = 'stylesheet';
    /* resolve path relative to this script file */
    const scriptSrc = document.currentScript ? document.currentScript.src : '';
    const base = scriptSrc ? scriptSrc.replace(/lock\.js$/, '') : '';
    link.href = base + 'lock.css';
    document.head.appendChild(link);
  }

  /* ---- prevent body scroll while locked ---- */
  document.documentElement.style.overflow = 'hidden';

  /* ---- append overlay ---- */
  function mount() {
    document.body.appendChild(overlay);

    const form    = document.getElementById('ns-lock-form');
    const input   = document.getElementById('ns-lock-pass');
    const errorEl = document.getElementById('ns-lock-error');
    const toggle  = document.getElementById('ns-lock-toggle');
    const card    = document.getElementById('ns-lock-card');

    /* eye toggle */
    toggle.addEventListener('click', function () {
      const isPass = input.type === 'password';
      input.type   = isPass ? 'text' : 'password';
      toggle.textContent = isPass ? '🙈' : '👁';
    });

    /* form submit */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (input.value === PASSWORD) {
        /* correct — unlock */
        sessionStorage.setItem(SESSION_KEY, 'yes');
        document.documentElement.style.overflow = '';
        overlay.style.transition = 'opacity .5s, transform .5s';
        overlay.style.opacity    = '0';
        overlay.style.transform  = 'scale(1.04)';
        setTimeout(function () { overlay.remove(); }, 520);
      } else {
        /* wrong — shake & show error */
        errorEl.textContent = '❌ Incorrect password. Please try again.';
        card.classList.remove('ns-shake');
        void card.offsetWidth; /* reflow to restart animation */
        card.classList.add('ns-shake');
        input.value = '';
        input.focus();
        setTimeout(function () {
          errorEl.textContent = '';
          card.classList.remove('ns-shake');
        }, 2000);
      }
    });

    /* clear error on typing */
    input.addEventListener('input', function () {
      errorEl.textContent = '';
    });
  }

  if (document.body) {
    mount();
  } else {
    document.addEventListener('DOMContentLoaded', mount);
  }
})();
