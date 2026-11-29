'use strict';
const gallery = document.querySelector('#gallery');
const cards = Array.from(gallery.querySelectorAll('figure'));
const filterBar = document.querySelector('.gallery-filters');
const filters = Array.from(filterBar.querySelectorAll('button'));
const more = document.querySelector('.gallery-more');
const count = document.querySelector('#gallery-count');
let category = 'tutti';
let expanded = false;
function matchingCards() {
  return cards.filter(card => category === 'tutti' || card.dataset.category === category);
}
function renderGallery() {
  const matches = matchingCards();
  const visible = new Set(expanded ? matches : matches.slice(0, 9));
  cards.forEach(card => { card.hidden = !visible.has(card); });
  count.textContent = visible.size + ' di ' + matches.length + ' fotografie';
  more.hidden = expanded || matches.length <= 9;
  more.textContent = 'Mostra tutte le ' + matches.length + ' fotografie';
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
}
filterBar.hidden = false;
filters.forEach(button => button.addEventListener('click', () => {
  category = button.dataset.filter;
  expanded = false;
  renderGallery();
}));
more.addEventListener('click', () => {
  expanded = true;
  renderGallery();
  const tenth = matchingCards()[9];
  if (tenth) tenth.querySelector('a').focus({preventScroll: true});
});
renderGallery();
const dialog = document.querySelector('.lightbox');
if (typeof dialog.showModal === 'function') {
  const image = dialog.querySelector('.lightbox-image');
  const caption = dialog.querySelector('#lightbox-caption');
  const position = dialog.querySelector('#lightbox-position');
  let active = 0;
  let opener = null;
  function showPhoto(index) {
    const matches = matchingCards();
    active = (index + matches.length) % matches.length;
    const card = matches[active];
    image.src = card.querySelector('a').href;
    image.alt = card.querySelector('img').alt;
    caption.textContent = card.querySelector('h3').textContent;
    position.textContent = (active + 1) + ' / ' + matches.length;
  }
  gallery.addEventListener('click', event => {
    const link = event.target.closest('.photo-link');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    showPhoto(matchingCards().indexOf(link.closest('figure')));
    dialog.showModal();
    document.body.classList.add('photo-is-open');
  });
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => showPhoto(active - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => showPhoto(active + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(active - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(active + 1); }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('photo-is-open');
    image.removeAttribute('src');
    if (opener) opener.focus({preventScroll: true});
  });
}
