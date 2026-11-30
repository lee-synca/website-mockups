// Concept switcher for presenting the six directions. Remove before going live.
(function () {
  var pages = [
    ['index.html', 'A · Curtains'],
    ['concept-day.html', 'B · One day'],
    ['concept-postcard.html', 'C · Postcards'],
    ['concept-siapo.html', 'D · Siapo'],
    ['concept-ask.html', 'E · Ask us'],
    ['concept-stall.html', 'F · Fruit stall']
  ];
  var here = location.pathname.split('/').pop() || 'index.html';
  var compact = innerWidth < 900;
  var bar = document.createElement('nav');
  bar.setAttribute('aria-label', 'Concepts');
  bar.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9999;display:flex;gap:4px;padding:5px;background:rgba(15,20,35,.9);border-radius:999px;font:600 13px/1 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3);white-space:nowrap';
  pages.forEach(function (p) {
    var a = document.createElement('a');
    var on = p[0] === here;
    a.href = p[0];
    a.title = p[1];
    a.textContent = compact && !on ? p[1].charAt(0) : p[1];
    a.style.cssText = 'padding:9px 13px;border-radius:999px;text-decoration:none;color:' + (on ? '#111' : '#fff') + ';background:' + (on ? '#F6B928' : 'transparent');
    if (on) a.setAttribute('aria-current', 'page');
    bar.appendChild(a);
  });
  document.body.appendChild(bar);
})();
