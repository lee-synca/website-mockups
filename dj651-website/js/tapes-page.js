(() => {
  const $ = s => document.querySelector(s);
  const T = window.TAPES || [];
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const nice = d => { const [y, m, dd] = d.split('-'); return `${+dd} ${MONTHS[m - 1]} ${y}`; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const state = { y: '', s: '', q: '' };
  let shown = [], cur = -1;

  /* filters */
  const years = [...new Set(T.map(t => t.d.slice(0, 4)))];
  const yBox = $('#years');
  yBox.innerHTML = `<button data-y="" aria-pressed="true">All</button>` + years.map(y => `<button data-y="${y}" aria-pressed="false">${y}</button>`).join('');
  const counts = {};
  T.forEach(t => { if (t.s) counts[t.s] = (counts[t.s] || 0) + 1; });
  const sel = $('#series');
  sel.innerHTML += Object.keys(counts).sort().map(s => `<option value="${esc(s)}">${esc(s)} (${counts[s]})</option>`).join('');

  const grid = $('#grid');
  const draw = () => {
    const q = state.q.trim().toLowerCase();
    shown = T.filter(t =>
      (!state.y || t.d.startsWith(state.y)) &&
      (!state.s || t.s === state.s) &&
      (!q || (t.t + ' ' + (t.g || '') + ' ' + (t.k || []).join(' ')).toLowerCase().includes(q)));
    grid.innerHTML = shown.map((t, i) => `
      <button class="tcard" data-i="${i}">
        <span class="tcard-art"><img src="img/cv/${t.id}.jpg" alt="" loading="lazy" width="480" height="480"></span>
        <span class="tcard-date">${nice(t.d)}</span>
        <span class="tcard-t">${esc(t.t)}</span>
        <span class="tcard-g">${esc(t.g || '')}</span>
      </button>`).join('');
    $('#count').textContent = shown.length === T.length ? `${T.length} tapes` : `${shown.length} of ${T.length} tapes`;
    $('#none').hidden = shown.length > 0;
    [...yBox.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.y === state.y));
  };

  yBox.onclick = e => { const b = e.target.closest('button'); if (b) { state.y = b.dataset.y; draw(); } };
  sel.onchange = () => { state.s = sel.value; draw(); };
  $('#q').oninput = e => { state.q = e.target.value; draw(); };
  $('#reset').onclick = () => { state.y = state.s = state.q = ''; sel.value = ''; $('#q').value = ''; draw(); };

  /* tape sheet */
  const sheet = $('#sheet');
  const open = i => {
    const t = shown[i]; if (!t) return;
    cur = i;
    $('#shArt').src = `img/cv/${t.id}.jpg`;
    $('#shArt').alt = `${t.t} cover`;
    $('#shDate').textContent = nice(t.d);
    $('#shTitle').textContent = t.t;
    $('#shMeta').textContent = [t.g, t.s ? `${t.s} series` : '', t.k ? `${t.k.length} tracks` : ''].filter(Boolean).join(' · ');
    $('#shLink').href = t.u;
    $('#shPrev').disabled = i === 0;
    $('#shNext').disabled = i === shown.length - 1;
    $('#shTracks').innerHTML = t.k
      ? `<ol class="tracks">${t.k.map(x => { const [a, n] = x.split('|'); return n ? `<li><div><b>${esc(n)}</b><span>${esc(a)}</span></div></li>` : `<li><div><b>${esc(a)}</b></div></li>`; }).join('')}</ol>`
      : `<p class="sheet-note">The tracklist for this one is on the cover. Press play to hear the whole tape.</p>`;
    sheet.querySelector('.sheet-body').scrollTop = 0;
    if (!sheet.open) sheet.showModal();
    history.replaceState(null, '', '#' + t.id);
  };
  grid.onclick = e => { const c = e.target.closest('.tcard'); if (c) open(+c.dataset.i); };
  $('#shPrev').onclick = () => open(cur - 1);
  $('#shNext').onclick = () => open(cur + 1);
  $('#shClose').onclick = () => sheet.close();
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener('close', () => history.replaceState(null, '', location.pathname));
  sheet.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' && cur > 0) open(cur - 1);
    if (e.key === 'ArrowRight' && cur < shown.length - 1) open(cur + 1);
  });

  draw();
  const want = location.hash.slice(1);
  if (want) { const i = shown.findIndex(t => t.id === want); if (i >= 0) open(i); }
})();
