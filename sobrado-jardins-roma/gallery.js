const galleryLinks = Array.from(document.querySelectorAll(".gallery figure a"));
const dialog = document.querySelector("#photo-dialog");
const largePhoto = document.querySelector("#large-photo");
const caption = document.querySelector("#photo-caption");
let activeIndex = 0;
let opener;

function showPhoto(index) {
  activeIndex = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[activeIndex];
  largePhoto.src = link.href;
  largePhoto.alt = link.querySelector("img").alt;
  caption.textContent = link.nextElementSibling.textContent;
}

if (typeof dialog.showModal === "function") {
  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(index);
      dialog.showModal();
    });
  });

  document.querySelector(".close-photo").addEventListener("click", () => dialog.close());
  document.querySelector("#previous-photo").addEventListener("click", () => showPhoto(activeIndex - 1));
  document.querySelector("#next-photo").addEventListener("click", () => showPhoto(activeIndex + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => opener?.focus());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
    if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
  });
}
