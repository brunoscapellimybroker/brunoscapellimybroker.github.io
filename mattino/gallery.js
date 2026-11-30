const viewer = document.getElementById("visualizador");
const photos = Array.from(document.querySelectorAll("#lista-fotos a"));
if (viewer && photos.length && typeof viewer.showModal === "function") {
  const image = document.getElementById("foto-ampliada");
  const caption = document.getElementById("legenda-foto");
  const count = document.getElementById("foto-contagem");
  const closeButton = document.getElementById("fechar-fotos");
  let current = 0;
  let opener;

  function show(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.textContent;
    caption.textContent = photo.textContent;
    count.textContent = "Foto " + (current + 1) + " de " + photos.length;
  }

  function open(event, index) {
    event.preventDefault();
    opener = event.currentTarget;
    show(index);
    viewer.showModal();
    closeButton.focus();
  }

  for (const link of document.querySelectorAll("a[data-photo-index]")) {
    link.addEventListener("click", event => open(event, Number(link.dataset.photoIndex)));
  }
  const allPhotos = document.getElementById("abrir-galeria");
  allPhotos.href = photos[0].href;
  allPhotos.addEventListener("click", event => open(event, 0));
  closeButton.addEventListener("click", () => viewer.close());
  document.getElementById("foto-anterior").addEventListener("click", () => show(current - 1));
  document.getElementById("foto-proxima").addEventListener("click", () => show(current + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => opener?.focus());
}
