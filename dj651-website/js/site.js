(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- hero crossfader ---------- */
  const hero = $('#hero'), fade = $('#xfade');
  let touched = false, t0 = performance.now();
  const setX = v => hero.style.setProperty('--x', v);
  const touch = () => { touched = true; hero.classList.add('touched'); };
  fade.addEventListener('input', () => { touch(); setX(fade.value); });
  fade.addEventListener('pointerdown', touch);
  /* until someone grabs it, the fader rides slowly side to side */
  const drift = now => {
    if (touched) return;
    const v = 50 + Math.sin((now - t0) / 1900) * 24;
    fade.value = v; setX(v);
    requestAnimationFrame(drift);
  };
  if (!calm) setTimeout(() => requestAnimationFrame(n => { t0 = n; drift(n); }), 1200);

  /* ---------- the crate ---------- */
  const T = window.TAPES || [], crate = $('#crate');
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const nice = d => { const [y, m, dd] = d.split('-'); return `${+dd} ${MONTHS[m - 1]} ${y}`; };

  crate.innerHTML = T.map((t, i) =>
    `<button class="tape" data-i="${i}" aria-label="${t.t.replace(/"/g, '&quot;')}, ${nice(t.d)}"><img src="img/cv/${t.id}.jpg" alt="" loading="${i < 6 ? 'eager' : 'lazy'}" draggable="false"></button>`).join('');
  const tapes = [...crate.children];
  let cur = -1;

  const years = [...new Set(T.map(t => t.d.slice(0, 4)))];
  const yBox = $('#years');
  yBox.innerHTML = years.map(y => `<button data-y="${y}" aria-pressed="false">${y}</button>`).join('');

  const show = i => {
    if (i === cur || !T[i]) return;
    cur = i;
    tapes.forEach((el, k) => el.classList.toggle('on', k === i));
    $('#nowDate').textContent = nice(T[i].d);
    $('#nowTitle').textContent = T[i].t;
    $('#nowLink').href = T[i].u;
    $('#nowCount').textContent = `Tape ${T.length - i} of ${T.length}`;
    const y = T[i].d.slice(0, 4);
    [...yBox.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.y === y));
  };

  let raf = 0;
  const lay = () => {
    raf = 0;
    const mid = crate.scrollLeft + crate.clientWidth / 2;
    let best = 0, bestD = 1e9;
    tapes.forEach((el, i) => {
      const w = el.offsetWidth, c = el.offsetLeft + w / 2;
      const raw = (c - mid) / (w * 0.72);
      const o = Math.max(-1, Math.min(1, raw));
      el.style.setProperty('--o', o.toFixed(3));
      el.style.setProperty('--a', Math.abs(o).toFixed(3));
      el.style.setProperty('--zi', Math.min(99, Math.round(Math.abs(raw) * 4)));
      if (Math.abs(raw) < bestD) { bestD = Math.abs(raw); best = i; }
    });
    show(best);
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(lay); };
  crate.addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);

  const go = (i, smooth = true) => {
    i = Math.max(0, Math.min(T.length - 1, i));
    const el = tapes[i];
    crate.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - crate.clientWidth / 2, behavior: smooth && !calm ? 'smooth' : 'auto' });
  };
  $('#prev').onclick = () => go(cur - 1);
  $('#next').onclick = () => go(cur + 1);
  yBox.onclick = e => { const b = e.target.closest('button'); if (b) go(T.findIndex(t => t.d.startsWith(b.dataset.y))); };
  crate.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  });

  /* drag to flick with a mouse; touch uses native scrolling */
  let down = false, sx = 0, sl = 0, moved = 0;
  crate.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = crate.scrollLeft; });
  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
    if (moved > 5) { crate.classList.add('drag'); crate.scrollLeft = sl - dx * 1.3; }
  });
  addEventListener('pointerup', () => {
    if (!down) return; down = false;
    if (crate.classList.contains('drag')) { crate.classList.remove('drag'); go(cur); }
  });
  crate.addEventListener('click', e => {
    const b = e.target.closest('.tape'); if (!b) return;
    if (moved > 5) { e.preventDefault(); return; }
    const i = +b.dataset.i;
    if (i === cur) window.open(T[i].u, '_blank', 'noopener'); else go(i);
  });
  go(0, false); lay();

  /* app section: four covers fanned out */
  const picks = ['t58', 't67', 't22', 't71'];
  $('#appStack').innerHTML = picks.map(id => `<img src="img/cv/${id}.jpg" alt="" loading="lazy">`).join('');

  /* video: only load YouTube when asked */
  const yt = $('#yt');
  yt.addEventListener('click', () => {
    yt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt.dataset.id}?autoplay=1" title="The Tongan / Fijian Anthem" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }, { once: true });

  /* booking form (prototype: nothing is sent yet) */
  const form = $('#bookForm'), note = $('#formNote');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.name.value.trim() || !form.contact.value.trim()) {
      note.textContent = 'Add your name and an email or phone number so 651 can reply.';
      (form.name.value.trim() ? form.contact : form.name).focus();
      return;
    }
    note.textContent = 'Booking request ready. (Prototype: this form is not connected yet.)';
  });

  /* reveals */
  const rv = document.querySelectorAll('.head, .feature, .slist li, .story-copy, .story-big, .app-copy, .app-stack, .book-grid > *');
  if (!calm && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    rv.forEach(el => { el.classList.add('rv'); io.observe(el); });
  }
})();
