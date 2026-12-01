(() => {
  const S = window.SESSIONS || [];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FIRST = 9;   // tracks shown before "Show all"

  document.getElementById('releases').innerHTML = S.map(r => {
    const lead = r.tracks[0];
    const rows = r.tracks.map((t, i) => `
      <li${i >= FIRST ? ' hidden' : ''}><button data-id="${t[1]}" data-t="${esc(t[0])}" aria-pressed="false">
        <b>${esc(t[0])}${t[2] ? `<small>with ${esc(t[2])}</small>` : ''}</b>${t[3] ? `<i>${t[3]} views</i>` : '<i></i>'}
      </button></li>`).join('');
    const more = r.tracks.length > FIRST ? `<button class="plist-more">Show all ${r.tracks.length} songs</button>` : '';
    const links = (r.links || []).map(l => `<a class="link" href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('');
    return `
    <section class="rel" id="${r.id}">
      <div class="wrap rel-grid">
        <div class="rel-stage">
          <div class="rel-screen"><img src="https://i.ytimg.com/vi/${lead[1]}/hqdefault.jpg" alt=""></div>
          <p class="rel-now" aria-live="polite">Press a song to play it.</p>
        </div>
        <div>
          <p class="rel-year">${esc(r.year)}</p>
          <h2>${r.name}</h2>
          <p class="rel-desc">${esc(r.desc)}</p>
          <ol class="plist">${rows}</ol>
          ${more}
          ${links ? `<div class="rel-links">${links}</div>` : ''}
        </div>
      </div>
    </section>`;
  }).join('');

  /* the releases are drawn after load, so a link like sessions.html#fiji needs a nudge */
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: 'instant' });

  /* one video plays at a time, in the screen beside its own track list */
  let live = null;
  const stop = () => {
    if (!live) return;
    live.screen.innerHTML = live.poster;
    live.now.textContent = 'Press a song to play it.';
    document.querySelectorAll('.plist button[aria-pressed=true]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    live = null;
  };
  const frame = (id, title) => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;

  document.getElementById('releases').addEventListener('click', e => {
    const more = e.target.closest('.plist-more');
    if (more) {
      more.previousElementSibling.querySelectorAll('li[hidden]').forEach(li => li.hidden = false);
      more.remove();
      return;
    }
    const b = e.target.closest('.plist button'); if (!b) return;
    const rel = b.closest('.rel'), screen = rel.querySelector('.rel-screen'), now = rel.querySelector('.rel-now');
    const was = b.getAttribute('aria-pressed') === 'true';
    stop();
    if (was) return;
    live = { screen, now, poster: screen.innerHTML };
    screen.innerHTML = frame(b.dataset.id, b.dataset.t);
    now.textContent = `Now playing: ${b.dataset.t}`;
    b.setAttribute('aria-pressed', 'true');
  });

  /* the anthem card turns into its own player */
  const a = document.getElementById('anthemPlay');
  a.addEventListener('click', () => {
    stop();
    const box = document.createElement('div');
    box.className = 'anthem'; box.style.padding = '0'; box.style.cursor = 'default';
    box.innerHTML = frame(a.dataset.id, 'The Tongan / Fijian Anthem');
    box.firstChild.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:2';
    a.replaceWith(box);
  }, { once: true });
})();
