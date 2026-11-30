(function () {
  var posts = window.MPG_POSTS || [];
  var LOCAL = { 'There is No Such Thing as a $0 Callout Fee': 'post.html' };
  var KIND = { tips: 'Tips', facts: 'Fact sheet', 'case': 'Case study', industry: 'Industry', news: 'Our news' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function when(d) { var p = d.split('-'); return +p[2] + ' ' + MONTHS[+p[1] - 1] + ' ' + p[0]; }
  function card(p) {
    var href = LOCAL[p.t] || p.u, bare = !p.i;
    return '<a class="post' + (bare ? ' bare k-' + p.k : '') + '" href="' + esc(href) + '">' +
      (bare ? '' : '<div class="post-pic"><img src="' + esc(p.i) + '" alt="" loading="lazy"></div>') +
      '<div class="post-body"><p class="meta-line">' + KIND[p.k] + ' <time datetime="' + p.d + '">' + when(p.d) + '</time></p>' +
      '<h3 class="wide">' + esc(p.t) + '</h3>' + (p.x ? '<p>' + esc(p.x) + '</p>' : '') +
      '<span class="go">Read it <span class="arr">→</span></span></div></a>';
  }

  /* index */
  var grid = document.getElementById('bgrid');
  if (grid) {
    var kind = 'all', q = '', shown = 12;
    var count = document.getElementById('bcount'), more = document.getElementById('bmore');
    var btns = document.querySelectorAll('#bfilters button'), search = document.getElementById('bq');
    function render() {
      var list = posts.filter(function (p) {
        return (kind === 'all' || p.k === kind) && (!q || (p.t + ' ' + p.x).toLowerCase().indexOf(q) > -1);
      });
      var slice = list.slice(0, shown);
      grid.innerHTML = slice.length ? slice.map(card).join('') :
        '<p class="bempty">Nothing matches that. Try a different word, or ring the office and ask a plumber.</p>';
      count.textContent = list.length ? 'Showing ' + slice.length + ' of ' + list.length + ' posts' : '';
      more.hidden = list.length <= shown;
    }
    [].forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        kind = b.dataset.f; shown = 12;
        [].forEach.call(btns, function (x) { x.setAttribute('aria-pressed', x === b); });
        render();
      });
    });
    search.addEventListener('input', function () { q = search.value.trim().toLowerCase(); shown = 12; render(); });
    more.querySelector('button').addEventListener('click', function () { shown += 12; render(); });
    render();
  }

  /* related posts on an article */
  var rel = document.getElementById('related');
  if (rel) {
    var want = (rel.dataset.titles || '').split('|');
    var picks = posts.filter(function (p) { return want.indexOf(p.t) > -1; });
    rel.innerHTML = picks.map(card).join('');
  }
})();
