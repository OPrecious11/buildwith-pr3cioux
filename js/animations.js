/* Scroll work is batched into one frame. Content is visible without JavaScript. */
(() => {
  'use strict';
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const nav = [...document.querySelectorAll('.site-nav__link')];
  const sections = nav.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  let ticking = false;
  function paintScroll() {
    const top = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, top / max) : 0})`;
    header.classList.toggle('is-scrolled', top > 24);
    let active = '';
    sections.forEach(section => { if (section.getBoundingClientRect().top <= 160) active = '#' + section.id; });
    nav.forEach(link => {
      if (link.getAttribute('href') === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    ticking = false;
  }
  function queuePaint() { if (!ticking) { ticking = true; requestAnimationFrame(paintScroll); } }
  window.addEventListener('scroll', queuePaint, { passive: true });
  window.addEventListener('resize', queuePaint, { passive: true });
  paintScroll();
  const reveal = [...document.querySelectorAll('[data-reveal]')];
  let observer;
  const showAll = () => reveal.forEach(element => element.classList.add('is-visible'));
  try {
    if ('IntersectionObserver' in window && window.portfolioMotionAllowed?.()) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -24px 0px' });
      reveal.forEach(element => { element.classList.add('will-reveal'); observer.observe(element); });
    } else { showAll(); }
  } catch (_) { reveal.forEach(element => element.classList.remove('will-reveal')); }
  window.addEventListener('portfolio-motion-change', () => { if (!window.portfolioMotionAllowed?.()) { showAll(); observer?.disconnect(); } });

  /* Gentle depth follows a mouse, with native scrolling and no cursor overlay. */
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const surfaces = [...document.querySelectorAll('.hero__visual, .project-stage')];
  surfaces.forEach(surface => {
    let frame = 0;
    let point;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      surface.style.setProperty('--tilt-x', '0deg');
      surface.style.setProperty('--tilt-y', '0deg');
    };
    surface.addEventListener('pointermove', event => {
      if (!finePointer.matches || !window.portfolioMotionAllowed?.()) return;
      point = { x: event.clientX, y: event.clientY };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = surface.getBoundingClientRect();
        if (!box.width || !box.height || !window.portfolioMotionAllowed?.()) return;
        const x = Math.max(-1, Math.min(1, (point.x - box.left) / box.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (point.y - box.top) / box.height * 2 - 1));
        surface.style.setProperty('--tilt-x', `${x * 3}deg`);
        surface.style.setProperty('--tilt-y', `${-y * 3}deg`);
      });
    }, { passive: true });
    surface.addEventListener('pointerleave', reset);
    surface.addEventListener('pointercancel', reset);
    finePointer.addEventListener('change', reset);
    window.addEventListener('portfolio-motion-change', reset);
  });
})();
