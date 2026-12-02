const viewer = document.querySelector('dialog');
const image = document.querySelector('#full-photo');
const caption = document.querySelector('#caption');
const position = document.querySelector('#position');
let photos = [];
let current = 0;

function show(index) {
  current = (index + photos.length) % photos.length;
  const photo = photos[current];
  image.src = photo.querySelector('img').src;
  image.alt = photo.dataset.caption;
  caption.textContent = photo.dataset.caption;
  position.textContent = `${current + 1} de ${photos.length}`;
}

if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const items = Array.from(gallery.querySelectorAll('[data-photo]'));
    items.forEach((item, index) => item.addEventListener('click', event => {
      event.preventDefault();
      photos = items;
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

const book = document.querySelector('.book-details');
document.querySelector('a[href="#book-harbor"]').addEventListener('click', () => {
  book.open = true;
});

const copyPhone = document.querySelector('#copy-phone');
const copyStatus = document.querySelector('#copy-status');
if (navigator.clipboard?.writeText) {
  copyPhone.hidden = false;
  copyPhone.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#phone').textContent);
      copyStatus.textContent = 'Número copiado.';
    } catch {
      copyStatus.textContent = 'Selecione o número acima para copiar.';
    }
  });
}
