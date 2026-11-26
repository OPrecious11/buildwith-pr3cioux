(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const artworks = window.portfolioArtworks || [];
  const grid = $('artwork-grid');
  const dialog = $('artwork-dialog');
  let visibleArtworks = artworks;
  let activeIndex = 0;
  let selectedCategory = "All";
  let displayLimit = 9;
  let trigger;

  function showArtwork(index) {
    activeIndex = index;
    const entry = visibleArtworks[index];
    $('artwork-preview').src = entry.src;
    $('artwork-preview').alt = entry.alt || entry.title;
    $('artwork-title').textContent = entry.title;
    $('artwork-description').textContent = [entry.category, entry.description].filter(Boolean).join(' · ');
    $('artwork-position').textContent = `${index + 1} / ${visibleArtworks.length}`;
    $('artwork-prev').disabled = index === 0;
    $('artwork-next').disabled = index === visibleArtworks.length - 1;
  }

  function renderArtworks(category) {
    visibleArtworks = category === 'All' ? artworks : artworks.filter(entry => entry.category === category);
    grid.replaceChildren();
    visibleArtworks.slice(0, displayLimit).forEach((entry, index) => {
      const card = document.createElement('article');
      card.className = 'artwork-card';
      const button = document.createElement('button');
      button.type = 'button';
      const image = document.createElement('img');
      image.src = entry.thumbnail || entry.src;
      image.alt = entry.alt || entry.title;
      image.loading = 'lazy';
      image.decoding = 'async';
      if (entry.width && entry.height) {
        image.width = entry.width;
        image.height = entry.height;
      }
      const title = document.createElement('span');
      title.className = 'artwork-card__title';
      title.textContent = entry.title;
      const label = document.createElement('span');
      label.className = 'artwork-card__category';
      label.textContent = entry.category;
      button.append(image, title, label);
      button.addEventListener('click', () => {
        trigger = button;
        showArtwork(index);
        dialog.showModal();
        document.body.classList.add('modal-open');
        $('artwork-close').focus();
      });
      card.append(button);
      grid.append(card);
    });
    $('artwork-count').textContent = `Showing ${Math.min(displayLimit, visibleArtworks.length)} of ${visibleArtworks.length} artworks`;
    $('artwork-more').hidden = visibleArtworks.length <= displayLimit;
  }

  if (artworks.length) {
    $('gallery-empty').hidden = true;
    $('artwork-toolbar').hidden = false;
    const filters = $('artwork-filters');
    ['All', ...new Set(artworks.map(entry => entry.category))].forEach(category => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = category;
      button.setAttribute('aria-pressed', String(category === 'All'));
      button.addEventListener('click', () => {
        [...filters.children].forEach(other => other.setAttribute('aria-pressed', String(other === button)));
        selectedCategory = category;
        displayLimit = 9;
        renderArtworks(category);
      });
      filters.append(button);
    });
    renderArtworks('All');
  }

  $('artwork-load-more').addEventListener('click', () => {
    const firstNew = displayLimit;
    displayLimit += 9;
    renderArtworks(selectedCategory);
    grid.children[firstNew]?.querySelector('button')?.focus({ preventScroll: true });
  });

  $('artwork-close').addEventListener('click', () => dialog.close());
  $('artwork-prev').addEventListener('click', () => showArtwork(activeIndex - 1));
  $('artwork-next').addEventListener('click', () => showArtwork(activeIndex + 1));
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    trigger?.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' && activeIndex > 0) { showArtwork(activeIndex - 1); event.preventDefault(); }
    if (event.key === 'ArrowRight' && activeIndex < visibleArtworks.length - 1) { showArtwork(activeIndex + 1); event.preventDefault(); }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  const palettes = [
    ['#2B2032', '#B83F2E', '#E7DDEC', '#E9E3DA', '#FFFCF7'],
    ['#182E2B', '#34796F', '#D4E4BF', '#F5DDA5', '#FFF5E1'],
    ['#28314D', '#445E8B', '#9FAFD8', '#E9B9A9', '#FDF0DE'],
    ['#38252C', '#9E4258', '#D7A7B2', '#ECCFBD', '#FFF7E8'],
    ['#162B39', '#126D80', '#86C6C6', '#F4C268', '#F7F4ED']
  ];
  let paletteIndex = 0;
  let currentPalette = palettes[0];
  function hslToHex(h,s,l) {
    h=((h%360)+360)%360; s/=100; l/=100;
    const a=s*Math.min(l,1-l);
    const channel=n=>{
      const k=(n+h/30)%12;
      return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');
    };
    return ('#'+channel(0)+channel(8)+channel(4)).toUpperCase();
  }
  function generatePalette() {
    const hue=Math.random()*360;
    return [hslToHex(hue,35,18),hslToHex(hue+28,65,43),hslToHex(hue-24,36,70),hslToHex(hue+42,52,83),hslToHex(hue,24,96)];
  }
  function luminance(hex) {
    const channels = hex.slice(1).match(/../g).map(value => {
      const channel = parseInt(value, 16) / 255;
      return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    });
    return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
  }
  function contrast(a, b) {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + .05) / (values[1] + .05);
  }
  function renderPalette() {
    const palette = currentPalette;
    const swatches = $('palette-swatches');
    swatches.replaceChildren();
    palette.forEach(hex => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = hex;
      button.style.background = hex;
      button.style.color = contrast(hex, '#FFFFFF') > contrast(hex, '#000000') ? '#FFFFFF' : '#000000';
      button.setAttribute('aria-label', `Copy ${hex}`);
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(hex);
          $('palette-status').textContent = `Copied ${hex}.`;
        } catch (_) {
          $('palette-status').textContent = `Color: ${hex}. Copy unavailable in this browser.`;
        }
      });
      swatches.append(button);
    });
    const foreground = palette[0];
    const background = palette[4];
    $('palette-preview').style.color = foreground;
    $('palette-preview').style.background = background;
    $('palette-contrast').textContent = `Text contrast: ${contrast(foreground, background).toFixed(1)}:1`;
  }
  $('palette-shuffle').addEventListener('click', () => {
    paletteIndex += 1;
    currentPalette = paletteIndex < palettes.length ? palettes[paletteIndex] : generatePalette();
    renderPalette();
    $('palette-status').textContent = 'New palette. Select a swatch to copy.';
  });
  $('palette-copy-all').addEventListener('click', async () => {
    const colors = currentPalette.join(', ');
    try { await navigator.clipboard.writeText(colors); $('palette-status').textContent = 'Palette copied.'; }
    catch (_) { $('palette-status').textContent = colors; }
  });
  renderPalette();
})();
