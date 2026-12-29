const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// WhatsApp: ubah nomor atau pesan di sini
const NOMOR = '6285697660026';
const PESAN = 'Halo Enin Bakehouse, saya ingin bertanya mengenai produk dan menu yang tersedia.';
$$('.wa').forEach(a => Object.assign(a, { href: `https://wa.me/${NOMOR}?text=${encodeURIComponent(a.dataset.msg || PESAN)}`, target: '_blank', rel: 'noopener' }));

// Navigasi HP
const bar = $('.bar'), burger = $('.burger');
const menu = v => { bar.classList.toggle('open', v); burger.setAttribute('aria-expanded', v); burger.textContent = v ? 'Close' : 'Menu'; };
burger.onclick = () => menu(!bar.classList.contains('open'));
$('#nav').onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

// Detail produk
$$('[data-open]').forEach(b => b.onclick = () => $('#' + b.dataset.open).showModal());
$$('.modal').forEach(m => m.onclick = e => { if (e.target === m || e.target.closest('.x')) m.close(); });

// Lightbox untuk galeri dan lembar menu
const box = $('#box');
let grup = [], now = 0;
const tampil = i => {
  now = (i + grup.length) % grup.length;
  const g = grup[now].querySelector('img');
  box.querySelector('img').src = g.src;
  box.querySelector('img').alt = box.querySelector('p').textContent = g.alt;
};
$$('[data-zoom]').forEach(b => b.onclick = () => { grup = [...b.parentElement.children]; tampil(grup.indexOf(b)); box.showModal(); });
box.onclick = e => { const d = e.target.dataset.go; if (d === '0' || e.target === box) box.close(); else if (d) tampil(now + +d); };
box.onkeydown = e => { if (e.key === 'ArrowLeft') tampil(now - 1); if (e.key === 'ArrowRight') tampil(now + 1); };
let x0 = 0;
box.ontouchstart = e => x0 = e.touches[0].clientX;
box.ontouchend = e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) tampil(now + (d < 0 ? 1 : -1)); };

// Kursor "View" (hanya untuk mouse)
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const c = $('.cursor');
  addEventListener('pointermove', e => {
    c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    c.classList.toggle('on', !!e.target.closest('[data-view]'));
  });
}


/* Bottom dock: highlight the section currently in view */
const dockLinks = [...document.querySelectorAll('.dock-link')];
const dockSections = dockLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
if ('IntersectionObserver' in window && dockLinks.length) {
  const dockSpy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      dockLinks.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
  dockSections.forEach(section => dockSpy.observe(section));
}
