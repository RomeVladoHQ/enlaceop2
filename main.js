(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menú móvil
  const b = $('#burger'), m = $('#mmenu');
  const menu = open => {
    b.setAttribute('aria-expanded', open);
    b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    m.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  b.addEventListener('click', () => menu(m.hidden));
  m.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) { menu(false); b.focus(); } });
  matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) menu(false); });

  // Aparición al hacer scroll, escalonada entre hermanos
  const rs = $$('[data-r]');
  rs.forEach(el => { const h = [...el.parentElement.children].filter(x => x.hasAttribute('data-r')); el.style.setProperty('--d', Math.min(h.indexOf(el), 5)); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.classList.contains('map')) setTimeout(() => e.target.classList.add('done'), 1500);
  }), { rootMargin: '0px 0px -10% 0px' });
  rs.forEach(el => io.observe(el));

  // Sección activa en el menú
  const links = $$('.nav a');
  const nav = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const hit = links.find(a => a.hash === '#' + e.target.id);
    links.forEach(a => a === hit ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => nav.observe(s));

  // WhatsApp flotante: se oculta donde ya hay un botón de WhatsApp a la vista
  const wa = $('.wa'), conBoton = new Set();
  const wio = new IntersectionObserver(es => {
    es.forEach(e => conBoton[e.isIntersecting ? 'add' : 'delete'](e.target));
    wa.classList.toggle('off', conBoton.size > 0);
  });
  [$('.hero .btn'), $('.contact')].forEach(x => wio.observe(x));

  // Los videos solo corren cuando se ven
  if (!quieto) {
    const vio = new IntersectionObserver(es => es.forEach(({ isIntersecting, target: v }) => {
      if (isIntersecting) { v.muted = true; v.play().catch(() => {}); } else v.pause();
    }), { rootMargin: '120px' });
    $$('video').forEach(v => vio.observe(v));
  }

  // Mapa y lista de estados, enlazados
  const map = $('.map'), tip = $('#maptip'), items = $$('#states li');
  const marca = key => {
    const p = key && $(`path[data-s="${key}"]`, map);
    map.classList.toggle('hot', !!p);
    $$('path.is', map).forEach(x => x.classList.remove('is'));
    items.forEach(li => li.classList.toggle('is', li.dataset.s === key));
    if (!p) return;
    p.classList.add('is');
    const r = p.getBoundingClientRect(), o = map.getBoundingClientRect();
    tip.textContent = items.find(li => li.dataset.s === key).textContent;
    tip.style.transform = `translate(${r.left - o.left + r.width / 2}px, ${r.top - o.top}px) translate(-50%, calc(-100% - 8px))`;
  };
  const oye = (el, key) => { el.addEventListener('pointerenter', () => marca(key)); el.addEventListener('pointerleave', () => marca(null)); };
  items.forEach(li => oye(li, li.dataset.s));
  $$('path.on', map).forEach(p => oye(p, p.dataset.s));
})();
