/* Native interactions; no framework, animation library, or build step needed. */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('enhanced');
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)');
  let motionPaused = reduceMotion.matches;
  try { motionPaused = reduceMotion.matches || localStorage.getItem('pr3cioux-motion') === 'paused'; } catch (_) { /* Storage can be disabled. */ }
  const motionButton = $('#motion-toggle');
  function applyMotion() {
    root.classList.toggle('motion-enabled', !motionPaused);
    root.classList.toggle('motion-paused', motionPaused);
    motionButton.setAttribute('aria-pressed', String(motionPaused));
    motionButton.textContent = motionPaused ? 'Resume motion ▷' : 'Pause motion Ⅱ';
    if (reduceMotion.matches) { motionButton.textContent = 'Reduced motion on'; motionButton.disabled = true; }
    else { motionButton.disabled = false; }
    window.dispatchEvent(new Event('portfolio-motion-change'));
  }
  window.portfolioMotionAllowed = () => !motionPaused && !reduceMotion.matches;
  applyMotion();
  motionButton.addEventListener('click', () => {
    motionPaused = !motionPaused;
    try { localStorage.setItem('pr3cioux-motion', motionPaused ? 'paused' : 'enabled'); } catch (_) { /* Optional preference. */ }
    applyMotion();
  });
  reduceMotion.addEventListener('change', () => {
    try { motionPaused = reduceMotion.matches || localStorage.getItem('pr3cioux-motion') === 'paused'; }
    catch (_) { motionPaused = reduceMotion.matches; }
    applyMotion();
  });

  /* Mobile navigation is a disclosure. Desktop links remain normal anchors. */
  const menu = $('#site-nav');
  const menuButton = $('#menu-toggle');
  function setMenu(open, restoreFocus = false) {
    const isOpen = open && mobile.matches;
    menu.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    $('.menu-toggle__text', menuButton).textContent = isOpen ? 'Close' : 'Menu';
    document.body.classList.toggle('menu-open', isOpen);
    if (restoreFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach(link => link.addEventListener('click', () => setMenu(false)));
  mobile.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });
  document.addEventListener('click', event => {
    if (menu.classList.contains('is-open') && !event.target.closest('.site-header')) setMenu(false);
  });

  const cards = $$('.project-card');
  $$('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    $('.projects').classList.toggle('is-filtered', filter !== 'all');
    $$('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    cards.forEach(card => {
      const shown = filter === 'all' || card.dataset.category === filter;
      card.hidden = !shown;
      if (shown) { count += 1; card.classList.add('is-visible'); }
    });
    $('#work-count').textContent = String(count).padStart(2, '0') + (count === 1 ? ' project' : ' projects');
  }));

  /* A native dialog provides focus containment, Escape, and accessible notes. */
  const dialog = $('#project-dialog');
  const dialogBody = $('#dialog-content');
  let projectTrigger = null;
  let galleryIndex = 0;
  let currentProject = null;
  function create(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null) node.textContent = value;
    return node;
  }
  function updateGallery() {
    if (!currentProject?.views.length) return;
    const view = currentProject.views[galleryIndex];
    const image = $('.gallery__image', dialogBody);
    image.src = view.src;
    image.alt = view.alt;
    image.width = view.width || 1363;
    image.height = view.height || 936;
    $('.gallery__caption', dialogBody).textContent = view.caption;
    const count = $('.gallery__count', dialogBody);
    if (count) {
      count.textContent = `${galleryIndex + 1} / ${currentProject.views.length}`;
      $('#gallery-prev').disabled = galleryIndex === 0;
      $('#gallery-next').disabled = galleryIndex === currentProject.views.length - 1;
    }
  }
  function openProject(key, trigger) {
    const project = window.portfolioProjects?.[key];
    if (!project || typeof dialog.showModal !== 'function') return false;
    currentProject = project;
    projectTrigger = trigger;
    galleryIndex = 0;
    dialogBody.replaceChildren();
    const title = create('h2', '', project.title); title.id = 'dialog-title';
    dialogBody.append(title, create('p', 'dialog-category', project.category));
    if (project.views.length) {
      const gallery = create('div', 'gallery');
      const image = create('img', 'gallery__image');
      image.width = 1363; image.height = 936;
      const footer = create('div', 'gallery__footer');
      const caption = create('p', 'gallery__caption'); caption.setAttribute('aria-live', 'polite'); footer.append(caption);
      if (project.views.length > 1) {
        const controls = create('div', 'gallery__controls');
        const prev = create('button', 'icon-button', '←');
        prev.type = 'button'; prev.id = 'gallery-prev'; prev.setAttribute('aria-label', 'Previous project image');
        const count = create('span', 'gallery__count');
        const next = create('button', 'icon-button', '→');
        next.type = 'button'; next.id = 'gallery-next'; next.setAttribute('aria-label', 'Next project image');
        prev.addEventListener('click', () => { galleryIndex = Math.max(0, galleryIndex - 1); updateGallery(); });
        next.addEventListener('click', () => { galleryIndex = Math.min(project.views.length - 1, galleryIndex + 1); updateGallery(); });
        controls.append(prev, count, next); footer.append(controls);
      }
      gallery.append(image, footer); dialogBody.append(gallery);
    }
    const notes = create('div', 'dialog-notes');
    const brief = create('div'); brief.append(create('h3', '', project.briefLabel || 'The brief'), create('p', '', project.brief));
    const contribution = create('div');
    contribution.append(create('h3', '', project.contributionLabel || 'My contribution'), create('small', '', project.role), create('p', '', project.contribution));
    notes.append(brief, contribution); dialogBody.append(notes);
    if (project.caseStudy) {
      const caseStudy = create('a', 'button button--accent dialog-live-link', 'Read the full case study');
      caseStudy.href = project.caseStudy;
      dialogBody.append(caseStudy);
    }
    const live = create('a', project.caseStudy ? 'button dialog-live-link' : 'button button--accent dialog-live-link', 'Visit the project ↗');
    live.href = project.url; live.target = '_blank'; live.rel = 'noopener noreferrer'; dialogBody.append(live);
    updateGallery(); dialog.showModal(); dialog.scrollTop = 0;
    document.body.classList.add('modal-open'); $('#dialog-close').focus(); return true;
  }
  $$('[data-project]').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (openProject(link.dataset.project, link)) event.preventDefault();
  }));
  $('#dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); projectTrigger?.focus({ preventScroll: true }); });
  dialog.addEventListener('keydown', event => {
    if (!currentProject || currentProject.views.length < 2) return;
    if (event.key === 'ArrowRight') { galleryIndex = Math.min(currentProject.views.length - 1, galleryIndex + 1); updateGallery(); event.preventDefault(); }
    if (event.key === 'ArrowLeft') { galleryIndex = Math.max(0, galleryIndex - 1); updateGallery(); event.preventDefault(); }
  });

  /* Native horizontal scroll supports touch swipe, buttons, and arrow keys. */
  const testimonials = $('.testimonials__track-wrap');
  const quotes = $$('.testimonials__card');
  const previous = $('#testimonials-prev');
  const next = $('#testimonials-next');
  let quoteIndex = 0;
  let quoteFrame = 0;
  function syncQuotes() {
    quoteIndex = Math.min(quotes.length - 1, Math.max(0, Math.round(testimonials.scrollLeft / testimonials.clientWidth)));
    previous.disabled = quoteIndex === 0; next.disabled = quoteIndex === quotes.length - 1;
    $('#testimonial-count').textContent = `${String(quoteIndex + 1).padStart(2, '0')} / ${String(quotes.length).padStart(2, '0')}`;
  }
  function goToQuote(index) {
    quoteIndex = Math.max(0, Math.min(index, quotes.length - 1));
    testimonials.scrollTo({ left: quoteIndex * testimonials.clientWidth, behavior: window.portfolioMotionAllowed() ? 'smooth' : 'instant' });
  }
  previous.addEventListener('click', () => goToQuote(quoteIndex - 1));
  next.addEventListener('click', () => goToQuote(quoteIndex + 1));
  testimonials.addEventListener('scroll', () => { cancelAnimationFrame(quoteFrame); quoteFrame = requestAnimationFrame(syncQuotes); }, { passive: true });
  testimonials.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { goToQuote(quoteIndex + 1); event.preventDefault(); }
    if (event.key === 'ArrowLeft') { goToQuote(quoteIndex - 1); event.preventDefault(); }
  });
  if ('ResizeObserver' in window) new ResizeObserver(() => { testimonials.scrollTo({ left: quoteIndex * testimonials.clientWidth, behavior: 'instant' }); }).observe(testimonials);
  syncQuotes();

  /* A small personal interaction: reveal the original portrait in color. */
  const portraitToggle = $('#portrait-toggle');
  portraitToggle.addEventListener('click', () => {
    const color = portraitToggle.getAttribute('aria-pressed') !== 'true';
    portraitToggle.setAttribute('aria-pressed', String(color));
    $('.hero__visual').classList.toggle('is-color', color);
    portraitToggle.textContent = color ? 'Back to monochrome ↗' : 'See me in color ↗';
  });

  const copy = $('#copy-email');
  let copyReset;
  copy.addEventListener('click', async () => {
    clearTimeout(copyReset);
    try { await navigator.clipboard.writeText('designwithpr3cioux@gmail.com'); copy.textContent = 'Copied ✓'; $('#copy-status').textContent = 'Email address copied.'; }
    catch (_) { copy.textContent = 'Use the email link ↗'; $('#copy-status').textContent = 'Copy is unavailable here. Select the email link to contact Precious.'; }
    copyReset = setTimeout(() => { copy.textContent = 'Copy email ⧉'; }, 3000);
  });
  function updateClock() {
    const now = new Date(); const time = $('#lagos-time'); time.dateTime = now.toISOString();
    time.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' }).format(now);
    $('#year').textContent = now.getFullYear();
  }
  updateClock(); setInterval(updateClock, 60000);
})();
