(() => {
  'use strict';

  const root = document.documentElement;
  let choice;

  try {
    choice = localStorage.getItem('pr3cioux-theme');
  } catch (_) {}

  function apply(theme) {
    root.dataset.theme = theme;

    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#19171c' : '#f4f0e9');

    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      button.title = button.getAttribute('aria-label');
    });
  }

  apply(choice === 'dark' ? 'dark' : 'light');
  root.classList.add('theme-ready');

  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);

    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.addEventListener('click', () => {
        choice = root.dataset.theme === 'dark' ? 'light' : 'dark';

        try {
          localStorage.setItem('pr3cioux-theme', choice);
        } catch (_) {}

        apply(choice);
      });
    });
  });
})();