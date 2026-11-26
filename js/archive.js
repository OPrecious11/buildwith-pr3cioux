(() => {
  'use strict';
  const cards = [...document.querySelectorAll('.archive-card')];
  const filters = [...document.querySelectorAll('[data-archive-filter]')];
  const count = document.getElementById('archive-count');
  function render(category) {
    let visible = 0;
    cards.forEach(card => {
      card.hidden = category !== 'all' && !card.dataset.categories.split(' ').includes(category);
      if (!card.hidden) visible++;
    });
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter.dataset.archiveFilter === category)));
    count.textContent = visible + (visible === 1 ? ' entry' : ' entries');
  }
  filters.forEach(filter => filter.addEventListener('click', () => render(filter.dataset.archiveFilter)));
  render('all');
})();
