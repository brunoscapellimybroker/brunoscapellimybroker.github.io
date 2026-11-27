const photos = [
  "Sala voltada para a piscina",
  "Sala de estar",
  "Cozinha vista junto à bancada",
  "Ambiente com bancada de trabalho",
  "Cozinha com armários planejados",
  "Área gourmet coberta",
  "Pátio e piscina aquecida",
  "Dormitório com janela",
  "Dormitório com armário",
  "Closet com portas de madeira",
  "Banheiro com box e bancada",
  "Banheira de hidromassagem",
  "Suíte principal",
  "Ambiente com sofá e iluminação indireta",
  "Banheiro com box e cuba",
  "Banheiro com bancada e espelho",
];

const viewer = document.getElementById("visualizador");
if (typeof viewer.showModal === "function") {
  const image = document.getElementById("foto-ampliada");
  const caption = document.getElementById("legenda-foto");
  const count = document.getElementById("foto-contagem");
  const closeButton = document.getElementById("fechar-fotos");
  let current = 0;
  let opener;

  function show(index) {
    current = (index + photos.length) % photos.length;
    const number = String(current + 1).padStart(2, "0");
    image.src = "assets/photo-" + number + ".webp";
    image.alt = photos[current];
    caption.textContent = photos[current];
    count.textContent = "Foto " + (current + 1) + " de " + photos.length;
  }

  function open(event, index) {
    event.preventDefault();
    opener = event.currentTarget;
    show(index);
    viewer.showModal();
    closeButton.focus();
  }

  for (const link of document.querySelectorAll("#fotos a")) {
    const number = Number(link.getAttribute("href").match(/(\d+)\.webp$/)[1]);
    link.addEventListener("click", event => open(event, number - 1));
  }
  document.getElementById("abrir-galeria").addEventListener("click", event => open(event, 0));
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
