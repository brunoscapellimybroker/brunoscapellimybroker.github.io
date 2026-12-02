const viewer = document.querySelector('dialog');
const image = document.querySelector('#full-photo');
const caption = document.querySelector('#caption');
const position = document.querySelector('#position');
let photos = [];
let current = 0;

function show(index) {
  current = (index + photos.length) % photos.length;
  const photo = photos[current];
  image.src = photo.href;
  image.alt = photo.dataset.caption;
  caption.textContent = photo.dataset.caption;
  position.textContent = `${current + 1} de ${photos.length}`;
}

if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const links = Array.from(gallery.querySelectorAll('[data-photo]'));
    links.forEach((link, index) => link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      photos = links;
      show(index);
      viewer.showModal();
      document.querySelector('#close-viewer').focus();
    }));
  });

  document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
  document.querySelector('#prev').addEventListener('click', () => show(current - 1));
  document.querySelector('#next').addEventListener('click', () => show(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}
