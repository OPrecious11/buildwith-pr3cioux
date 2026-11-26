(() => {
  'use strict';
  const nav = document.querySelector('.case-contents, .ked-contents');
  if (nav) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    let queued = false;
    function highlight() {
      let active = null;
      const threshold = nav.getBoundingClientRect().bottom + 55;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= threshold) active = links[index];
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10) active = links.at(-1);
      links.forEach(link => {
        if (link === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      if (active && active !== highlight.previous) {
        const left = active.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
        if (left < nav.scrollLeft || left + active.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = left - 8;
      }
      highlight.previous = active;
      queued = false;
    }
    const requestHighlight = () => {
      if (!queued) { queued = true; requestAnimationFrame(highlight); }
    };
    window.addEventListener('scroll', requestHighlight, { passive:true });
    window.addEventListener('resize', requestHighlight, { passive:true });
    highlight();
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'screen-dialog';
  dialog.setAttribute('aria-label', 'Expanded project screen');
  dialog.innerHTML = '<div class="screen-dialog__header"><span>Project screen</span><button type="button" class="icon-button" aria-label="Close expanded screen">×</button></div><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.append(dialog);
  const close = dialog.querySelector('button');
  let opener;
  function expand(image, caption, trigger) {
    opener = trigger;
    dialog.querySelector('img').src = image.currentSrc || image.src;
    dialog.querySelector('img').alt = image.alt;
    dialog.querySelector('figcaption').textContent = caption || image.alt;
    dialog.showModal();
    document.body.classList.add('modal-open');
    close.focus();
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    opener?.focus({ preventScroll:true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  document.querySelectorAll('.ked-feature__figure img, .ked-hero-image img, .moovable-cover img, .case-cover img, .case-view img').forEach(image => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'screen-expand';
    button.setAttribute('aria-label', 'Expand: ' + image.alt);
    image.before(button);
    button.append(image);
    button.addEventListener('click', () => expand(image, image.closest('figure')?.querySelector('figcaption')?.textContent, button));
  });

  const showcase = document.getElementById('website-walkthrough');
  if (showcase) {
    const slides = [
      ['home','Discover the studio','An immersive introduction uses rotating artwork, large typography and a clear project inquiry action.',''],
      ['portfolio','Find relevant artwork','Category filters make the studio’s work easier to discover, and the artwork viewer offers a closer look.','portfolio.html'],
      ['services','Understand the disciplines','Illustrated chapters pair stunning artwork with practical information on the services offered.','services.html'],
      ['inquiry','Begin the collaboration','Selecting a discipline adapts the package options. The structured form collects project requirements in one place.','start-project.html']
    ];
    const image = showcase.querySelector('#showcase-image');
    const tabs = [...showcase.querySelectorAll('[data-slide]')];
    const play = showcase.querySelector('#showcase-play');
    const next = showcase.querySelector('#showcase-next');
    const expandButton = showcase.querySelector('[data-expand]');
    let index = 0;
    let timer;
    function show(i) {
      index = i;
      const [file,title,description,url] = slides[index];
      image.src = '../assets/images/projects/kedailida-' + file + '.jpg';
      image.alt = 'KEDAILIDA website — ' + title;
      showcase.querySelector('#showcase-title').textContent = title;
      showcase.querySelector('#showcase-description').textContent = description;
      showcase.querySelector('#showcase-link').href = 'https://kedailida.com/' + url;
      showcase.querySelector('#showcase-count').textContent = (index + 1) + ' / ' + slides.length;
      tabs.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    function stop() {
      clearInterval(timer);
      timer = undefined;
      play.textContent = 'Play walkthrough';
      play.setAttribute('aria-pressed','false');
    }
    tabs.forEach((button,i) => button.addEventListener('click', () => { stop(); show(i); }));
    next.addEventListener('click', () => { stop(); show((index + 1) % slides.length); });
    play.addEventListener('click', () => {
      if (timer) { stop(); return; }
      if (index === slides.length - 1) show(0);
      play.textContent = 'Pause walkthrough';
      play.setAttribute('aria-pressed','true');
      timer = setInterval(() => {
        if (index === slides.length - 1) { stop(); return; }
        show(index + 1);
      }, 3200);
    });
    expandButton.addEventListener('click', () => { stop(); expand(image, slides[index][1], expandButton); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  }

  const rider = document.getElementById('rider-showcase');
  if (rider) {
    const groups = [...rider.querySelectorAll('[data-rider-group]')];
    const screens = [...rider.querySelectorAll('[data-rider-screen]')];
    const image = rider.querySelector('#rider-screen');
    const title = rider.querySelector('#rider-screen-title');
    const description = rider.querySelector('#rider-screen-description');
    const counter = rider.querySelector('#rider-counter');
    const previous = rider.querySelector('#rider-prev');
    const next = rider.querySelector('#rider-next');
    const expander = rider.querySelector('.rider-screen-expand');
    let activeScreens = screens.filter(screen => !screen.hidden);
    let index = 0;
    function selectScreen(i) {
      index = i;
      const screen = activeScreens[index];
      image.src = screen.dataset.src;
      image.alt = 'Rider App — ' + screen.dataset.title;
      title.textContent = screen.dataset.title;
      description.textContent = screen.dataset.description;
      counter.textContent = (index + 1) + ' / ' + activeScreens.length;
      previous.disabled = index === 0;
      next.disabled = index === activeScreens.length - 1;
      screens.forEach(item => item.setAttribute('aria-pressed', String(item === screen)));
    }
    groups.forEach(group => group.addEventListener('click', () => {
      groups.forEach(item => item.setAttribute('aria-pressed', String(item === group)));
      screens.forEach(screen => { screen.hidden = screen.dataset.group !== group.dataset.riderGroup; });
      activeScreens = screens.filter(screen => !screen.hidden);
      rider.querySelector('.rider-thumbnails').scrollTop = 0;
      selectScreen(0);
    }));
    screens.forEach(screen => screen.addEventListener('click', () => selectScreen(activeScreens.indexOf(screen))));
    previous.addEventListener('click', () => selectScreen(index - 1));
    next.addEventListener('click', () => selectScreen(index + 1));
    expander.addEventListener('click', () => expand(image, title.textContent, expander));
    rider.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' && index < activeScreens.length - 1) { selectScreen(index + 1); event.preventDefault(); }
      if (event.key === 'ArrowLeft' && index > 0) { selectScreen(index - 1); event.preventDefault(); }
    });
    selectScreen(0);
  }
  const flow = document.querySelector('#operator-flow');
  if (flow) {
    const steps = [
      ['Receive a shipment request','A business creates a request and the operator reviews the delivery requirements in context.','Business → Operator','Request received'],
      ['Coordinate the dispatch','The operator considers coverage and fleet availability, then coordinates the assigned delivery.','Operator → Rider','Dispatch coordinated'],
      ['Track the delivery','The rider handles the delivery and shares progress updates with the operational teams.','Rider → Business & Operator','Delivery in progress'],
      ['Review the outcome','Teams review the delivery record and the associated financial activity.','Operator & Business','Delivery reviewed']
    ];
    const buttons = [...flow.querySelectorAll('[data-flow-step]')];
    buttons.forEach((button,index) => button.addEventListener('click', () => {
      const [title,description,role,state] = steps[index];
      flow.querySelector('#flow-title').textContent = title;
      flow.querySelector('#flow-description').textContent = description;
      flow.querySelector('#flow-role').textContent = role;
      flow.querySelector('#flow-state').textContent = state;
      buttons.forEach((item,i) => item.setAttribute('aria-pressed', String(i === index)));
      flow.querySelectorAll('.flow-demo__state span').forEach((item,i) => item.classList.toggle('is-complete', i <= index));
    }));
  }
})();
