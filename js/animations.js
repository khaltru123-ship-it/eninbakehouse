(() => {
  const all = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pecah judul jadi kata, wordmark footer jadi huruf
  all('[data-reveal=words]').forEach(h => {
    h.setAttribute('aria-label', h.textContent);
    h.innerHTML = h.textContent.split(' ').map((k, i) => `<span class="w" aria-hidden="true"><i style="--i:${i}">${k}</i></span>`).join(' ');
  });
  const word = document.querySelector('.word');
  let n = 0;
  word.innerHTML = word.textContent.split(' ').map(w => `<span class="wd" aria-hidden="true">${[...w].map(c => `<span style="--i:${n++}">${c}</span>`).join('')}</span>`).join(' ');

  const count = el => {
    const n = +el.dataset.count, dec = n % 1 ? 1 : 0, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = (n * (1 - (1 - p) ** 3)).toFixed(dec); if (p < 1) requestAnimationFrame(step); };
    if (!calm) requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (!x.isIntersecting) return;
    x.target.classList.add('in'); x.target.querySelectorAll('[data-count]').forEach(count); io.unobserve(x.target);
  }), { threshold: .12 });
  all('[data-reveal]').forEach(e => io.observe(e));

  // Indikator menu aktif
  const blob = document.querySelector('.blob'), links = all('#nav a');
  const mark = a => {
    links.forEach(l => l.classList.toggle('on', l === a));
    blob.style.left = (a ? a.offsetLeft : 0) + 'px'; blob.style.width = (a ? a.offsetWidth : 0) + 'px';
  };
  const spy = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) mark(links.find(a => a.hash === '#' + x.target.id));
  }), { rootMargin: '-45% 0px -50%' });
  all('main > section').forEach(s => spy.observe(s));

  // Parallax ringan, lebih halus di HP
  if (calm) return;
  const items = all('[data-speed]');
  let wait = false;
  const move = () => {
    const f = innerWidth < 960 ? .3 : 1;
    items.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.transform = `translate3d(0, ${(r.top + r.height / 2 - innerHeight / 2) * el.dataset.speed * f}px, 0)`;
    });
    wait = false;
  };
  addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(move); } }, { passive: true });
  move();
})();
