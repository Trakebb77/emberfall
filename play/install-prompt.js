/* Emberfall install helper: shows a small "Install app" pill when the browser can install the game,
   and a one-time Add to Home Screen hint on iPhone Safari. Hidden once installed. */
(function () {
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true || window.matchMedia('(display-mode: fullscreen)').matches;
  if (standalone || location.protocol === 'file:') return;
  var deferred = null;
  var pill = document.createElement('div');
  pill.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:99999;display:none;align-items:center;gap:10px;' +
    'background:#1a0f2e;color:#ffd700;border:1px solid #ffd700;border-radius:999px;padding:9px 16px;font:600 14px Segoe UI,system-ui,sans-serif;' +
    'box-shadow:0 4px 18px rgba(0,0,0,.6);cursor:pointer;max-width:92vw';
  var label = document.createElement('span');
  var close = document.createElement('span');
  close.textContent = '\u2715';
  close.style.cssText = 'color:#e8dff5;opacity:.7;padding-left:6px';
  pill.appendChild(label); pill.appendChild(close);
  function show(text) {
    if (sessionStorage.getItem('ember-install-dismissed')) return;
    label.textContent = text; pill.style.display = 'flex';
    if (!pill.parentNode) document.body.appendChild(pill);
  }
  close.addEventListener('click', function (e) {
    e.stopPropagation(); pill.style.display = 'none'; sessionStorage.setItem('ember-install-dismissed', '1');
  });
  label.addEventListener('click', function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; pill.style.display = 'none'; });
    } else {
      alert('To install: tap the Share button in Safari, then "Add to Home Screen".');
    }
  });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e; show('Install Emberfall as an app');
  });
  window.addEventListener('appinstalled', function () { pill.style.display = 'none'; });
  var ua = navigator.userAgent;
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) {
    window.addEventListener('load', function () { setTimeout(function () { show('Install: Share \u2192 Add to Home Screen'); }, 2500); });
  }
})();
