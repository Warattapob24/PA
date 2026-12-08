'use strict';
(() => {
  const box = document.getElementById('pa-gallery');
  if (!box || typeof PA_PHOTOS === 'undefined' || !PA_PHOTOS.length) return;
  const grid = box.querySelector('[data-gallery]');
  PA_PHOTOS.forEach(({ file, caption }) => {
    const figure = document.createElement('figure');
    figure.className = 'card-glass';
    const img = document.createElement('img');
    img.src = 'assets/photos/' + file;
    img.alt = caption;
    img.loading = 'lazy';
    const text = document.createElement('figcaption');
    text.textContent = caption;
    figure.append(img, text);
    grid.append(figure);
  });
  box.hidden = false;
})();
