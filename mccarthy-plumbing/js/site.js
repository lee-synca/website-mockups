(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var TEL = '<a class="btn btn-neon" href="tel:0399310905">Call 03 9931 0905</a>';

  /* The neon intro plays once per visit */
  try { sessionStorage.setItem('mpg-seen', '1'); } catch (e) {}

  /* Header, mobile call bar, menu */
  var bar = $('top-bar'), callbar = $('callbar'), menuBtn = $('menu-btn'), root = document.documentElement;
  function onScroll() {
    if (bar) bar.classList.toggle('solid', scrollY > 60);
    if (callbar) callbar.classList.toggle('up', scrollY > innerHeight * 0.6);
    storyScroll();
  }
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
    $('menu').addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    addEventListener('resize', function () { if (innerWidth > 1180) setMenu(false); });
  }

  /* Problem picker (home). The "while you wait" lines are draft advice for Dave to check. */
  var problems = [
    { k: 'No hot water', img: 'rheem.jpg', alt: 'A plumber servicing a Rheem continuous-flow hot water unit', href: 'residential.html#hot-water',
      t: 'Hot water is our jam.',
      now: 'Check if it\'s every tap or just one, and read us the brand and size off the sticker on the unit.',
      p: 'We repair what can be repaired and give straight advice on a replacement when it can\'t.',
      l: ['Gas', 'Electric', 'Heat pump', 'Solar', 'Continuous flow'] },
    { k: 'Blocked drain', img: 'van-shovel.jpg', alt: 'Two plumbers with a shovel beside a McCarthy van', href: 'residential.html#drains',
      t: 'Cleared, then looked at properly.',
      now: 'Stop running water into it, and leave the chemical drain cleaner on the shelf.',
      p: 'Every one of our plumbers is trained on drain-clearing machinery. We clear it, then put a camera down to see why it blocked.',
      l: ['High-pressure jetter', 'CCTV camera', 'Excavation if needed'] },
    { k: 'Burst pipe', img: 'meter.jpg', alt: 'A plumber working at a water meter in a front garden', href: 'residential.html#burst',
      t: 'On site within two hours.',
      now: 'Turn the water off at the meter. It\'s usually out the front, near the boundary.',
      p: 'Sooner if one of us is already nearby. We fix burst pipes and failed flexi hoses, and find the leaks you can\'t see.',
      l: ['Burst pipes', 'Flexi hoses', 'Leak detection'] },
    { k: 'I can smell gas', img: 'kitchen.jpg', alt: 'A plumber with his tool bag in a kitchen', href: 'residential.html#gas',
      t: 'Type A licensed gas fitters.',
      now: 'Turn the gas off at the meter, open the doors and windows, and don\'t touch switches or flames.',
      p: 'We find and fix gas leaks, service appliances and install new ones. We want you cooking with gas.',
      l: ['Gas leaks', 'Appliance servicing', 'New installations'] },
    { k: 'Roof is leaking', img: 'roof.jpg', alt: 'A roof plumber in a harness setting up a ladder at a brick house', href: 'residential.html#roof',
      t: 'No cowboys on your roof.',
      now: 'Bucket under the drip, and take a photo of the ceiling stain so we know where to start.',
      p: 'Licensed roof plumbers, harnessed and trained for heights. From a gutter clean to a new roof.',
      l: ['Roof leaks', 'Gutters and downpipes', 'New roofing'] },
    { k: 'Tap or toilet', img: 'toilet.jpg', alt: 'A plumber fitting a toilet and smiling at the camera', href: 'residential.html#taps',
      t: 'Repaired or replaced, neatly.',
      now: 'A drip can usually wait for business hours. If it can\'t, turn it off at the little tap under the basin or behind the toilet.',
      p: 'Toilets, mixers, basins, baths and bidets. If it only needs a washer, we\'ll say so.',
      l: ['Tap service from $165', 'Toilets', 'Mixers and basins'] }
  ];
  var opts = $('fix-opts'), panel = $('fix-panel');
  function show(i) {
    var d = problems[i];
    [].forEach.call(opts.children, function (c, j) { c.setAttribute('aria-selected', j === i); });
    panel.classList.remove('swap');
    panel.innerHTML =
      '<div class="fix-copy"><p class="kicker">' + d.k + '</p><h3 class="wide">' + d.t + '</h3>' +
      '<div class="fix-now"><span>while you wait</span><p>' + d.now + '</p></div>' +
      '<p>' + d.p + ' <a class="textlink" href="' + d.href + '">More →</a></p><ul class="fix-tags">' +
      d.l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + TEL + '</div>' +
      '<div class="fix-pic"><img src="img/' + d.img + '" alt="' + d.alt + '"></div>';
    void panel.offsetWidth;
    panel.classList.add('swap');
  }
  if (opts && panel) {
    problems.forEach(function (d, i) {
      var b = document.createElement('button');
      b.className = 'fix-opt'; b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = d.k;
      b.addEventListener('click', function () { show(i); });
      opts.appendChild(b);
    });
    show(0);
  }

  /* Story (home): vertical scroll drives a sideways track on wide screens */
  var story = $('story'), track = $('story-track'), fill = $('story-fill');
  var extra = 0, flat = true;
  function storySize() {
    if (!track) return;
    flat = reduce || innerWidth < 900 || innerHeight < 560;
    story.classList.toggle('flat', flat);
    if (flat) { story.style.height = ''; track.style.transform = ''; return; }
    extra = Math.max(0, track.scrollWidth - innerWidth);
    story.style.height = (innerHeight + extra) + 'px';
    storyScroll();
  }
  function storyScroll() {
    if (flat || !track) return;
    var r = story.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    track.style.transform = 'translate3d(' + (-p * extra) + 'px,0,0)';
    fill.style.transform = 'scaleX(' + p + ')';
  }
  addEventListener('resize', storySize);
  addEventListener('load', storySize);
  storySize();
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Suburbs (home, contact) */
  var burbsEl = $('burbs');
  if (burbsEl) {
    var base = 'https://mccarthyplumbinggroup.com.au/';
    var burbs = [['Altona', 'best-emergency-plumber-altona/'], ['Altona Meadows', 'best-emergency-plumber-altona-meadows/'], ['Altona North', 'plumber-altona-north/'], ['Caroline Springs', 'plumber-caroline-springs'], ['Deer Park', 'best-emergency-plumber-deer-park/'], ['Derrimut', 'plumber-derrimut'], ['Footscray', 'plumber-footscray'], ['Hoppers Crossing', 'best-emergency-plumber-hoppers-crossing/'], ['Lara', 'plumber-lara'], ['Laverton', 'plumber-laverton/'], ['Laverton North', 'plumber-laverton-north'], ['Manor Lakes', 'plumber-manor-lakes'], ['Melton', 'plumber-melton'], ['Newport', 'plumber-newport/'], ['Point Cook', 'plumber-point-cook/'], ['Seddon', 'plumber-seddon'], ['Spotswood', 'plumber-spotswood'], ['Sunshine', 'plumber-sunshine'], ['Tarneit', 'plumber-tarneit/'], ['Truganina', 'plumber-truganina/'], ['Werribee', 'best-emergency-plumber-werribee/'], ['Williams Landing', 'plumber-williams-landing/'], ['Williamstown', 'best-emergency-plumber-williamstown/'], ['Wyndham Vale', 'plumber-wyndham-vale/'], ['Yarraville', 'plumber-yarraville/']];
    burbsEl.innerHTML = burbs.map(function (b) { return '<a href="' + base + b[1] + '">' + b[0] + '</a>'; }).join('');
  }

  /* Project filters */
  var grid = $('pgrid');
  if (grid) {
    var btns = document.querySelectorAll('.filters button');
    [].forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.f;
        [].forEach.call(btns, function (x) { x.setAttribute('aria-pressed', x === b); });
        grid.classList.toggle('filtered', f !== 'all');
        [].forEach.call(grid.children, function (c) {
          c.hidden = f !== 'all' && c.dataset.kind !== f;
          c.classList.add('in');
        });
      });
    });
  }

  /* Quote form (concept only) */
  var quote = $('quote');
  if (quote) quote.addEventListener('submit', function (e) {
    e.preventDefault();
    $('note').textContent = 'Not sent. This is a design concept, so the form isn\'t connected yet. Call 03 9931 0905.';
  });

  /* Reveal on scroll */
  var els = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) {
    [].forEach.call(els, function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    [].forEach.call(els, function (el) { io.observe(el); });
  }
})();
