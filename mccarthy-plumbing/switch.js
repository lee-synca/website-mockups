/* Concept switcher bar, shared by the three homepage concepts. Not part of the real site. */
(function () {
  var items = [['index.html', "1 · The sign's on"], ['concept-2.html', '2 · Point at the problem'], ['concept-3.html', '3 · Lifelong plumber']];
  var here = location.pathname.split('/').pop() || 'index.html';
  var style = document.createElement('style');
  style.textContent = '.cswitch{position:fixed;left:50%;bottom:.8rem;transform:translateX(-50%);z-index:999;display:flex;gap:.15rem;padding:.3rem;border-radius:999px;background:rgba(30,30,30,.94);font:500 12px/1 system-ui,sans-serif;white-space:nowrap;max-width:calc(100vw - 1rem);overflow-x:auto;box-shadow:0 4px 18px rgba(0,0,0,.35)}' +
    '.cswitch a{padding:.6rem .75rem;border-radius:999px;text-decoration:none;letter-spacing:0;text-transform:none;color:#fff}' +
    '.cswitch a[aria-current]{background:#fff;color:#000}' +
    '@media (max-width:720px){.cswitch.lift{bottom:5rem}}';
  document.head.appendChild(style);
  var nav = document.createElement('nav');
  nav.className = 'cswitch' + (document.getElementById('callbar') ? ' lift' : '');
  nav.setAttribute('aria-label', 'Concepts');
  items.forEach(function (it) {
    var a = document.createElement('a');
    a.href = it[0]; a.textContent = it[1];
    if (it[0] === here) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
})();
