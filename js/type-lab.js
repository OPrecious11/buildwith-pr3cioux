(() => {
  'use strict';
  const lab = document.querySelector('.type-lab');
  if (!lab) return;
  const text = lab.querySelector('#type-text');
  const font = lab.querySelector('#type-font');
  const size = lab.querySelector('#type-size');
  const spacing = lab.querySelector('#type-spacing');
  const preview = lab.querySelector('.type-lab__preview-text');
  const status = lab.querySelector('#type-status');
  const families = {
    Outfit: "'Outfit', sans-serif",
    Syne: "'Syne', sans-serif",
    'Instrument Serif': "'Instrument Serif', serif",
    'DM Sans': "'DM Sans', sans-serif"
  };
  function update() {
    preview.textContent = text.value.trim() || 'Good design starts with curiosity.';
    preview.style.fontFamily = families[font.value];
    preview.style.fontSize = size.value + 'px';
    preview.style.letterSpacing = spacing.value + 'em';
    lab.querySelector('#type-size-value').textContent = size.value + 'px';
    lab.querySelector('#type-spacing-value').textContent = spacing.value + 'em';
    status.textContent = '';
  }
  lab.addEventListener('input', update);
  lab.querySelector('#type-reset').addEventListener('click', () => {
    text.value = 'Good design starts with curiosity.';
    font.value = 'Outfit';
    size.value = '64';
    spacing.value = '-0.04';
    update();
  });
  lab.querySelector('#type-copy').addEventListener('click', async () => {
    const css = 'font-family: ' + families[font.value] + ';\nfont-size: ' + size.value + 'px;\nletter-spacing: ' + spacing.value + 'em;';
    try { await navigator.clipboard.writeText(css); status.textContent = 'CSS copied.'; }
    catch (_) { status.textContent = css; }
  });
  update();
})();
