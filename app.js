const projects = [
  { file: "13525a23-f357-43d0-8231-7f850762c054.JPG", title: "Salon aux tons doux", category: "salons", alt: "Canapé et fauteuils clairs réunis dans un salon lumineux" },
  { file: "0f0be557-dc3f-456b-a35f-ae58ae25b637.JPG", title: "Salon contemporain", category: "salons", alt: "Ensemble de salon clair avec canapé et assises assorties" },
  { file: "1ce7a9dc-2ed4-42d5-a170-df10cde2d3c5.JPG", title: "Canapé d’angle", category: "salons", alt: "Canapé d’angle aménagé dans un grand salon" },
  { file: "2ab8d8b0-ef45-4013-825f-151a1fb6a76a.JPG", title: "Canapé et fauteuils", category: "salons", alt: "Salon aménagé avec canapé d’angle et fauteuils" },
  { file: "34c49a38-91cc-4c26-bdd7-40c1ceef9237.JPG", title: "Base de lit capitonnée", category: "chambres", alt: "Base de lit tapissée dans une chambre" },
  { file: "41d19a44-3399-4581-b4ce-17ada881e6f4.JPG", title: "Salon aux accents terracotta", category: "salons", alt: "Canapé et fauteuils avec coussins aux tons terracotta" },
  { file: "4b7a74be-c107-4855-9bd3-e1d8ef9eb273.JPG", title: "Tête de lit et sommier", category: "chambres", alt: "Tête de lit tapissée et sommier dans une chambre" },
  { file: "4df3bbbe-01ee-4d64-87b8-277a18174d38.JPG", title: "Lit habillé de tissu", category: "chambres", alt: "Ensemble de lit avec tête et base tapissées" },
  { file: "5383d879-3f54-43f4-b12c-9da1e35b3abc.JPG", title: "Assises de salon", category: "assises", alt: "Fauteuils et canapé disposés autour d’une table basse" },
  { file: "66441d8c-d560-4a2a-8d65-96a962a6617b.JPG", title: "Salon en angle", category: "salons", alt: "Salon d’angle aux tons neutres dans un intérieur lumineux" },
  { file: "67cdbadc-a9b7-4cda-a8c9-795c90a9ecd9.JPG", title: "Ensemble de salon", category: "salons", alt: "Canapés et fauteuils installés dans un salon" },
  { file: "67e24232-0a4a-40a1-b414-0ea4d2bcd39f.JPG", title: "Tête de lit capitonnée", category: "chambres", alt: "Tête de lit à panneaux tapissés dans une chambre" },
  { file: "760c9e4a-4b59-4af1-a007-a926fd3bc812.JPG", title: "Salon aux lignes épurées", category: "salons", alt: "Ensemble de canapés clairs dans un intérieur moderne" },
  { file: "7f9e1ec1-4033-48de-a9ce-23f8d59d31ac.JPG", title: "Détail de finition", category: "assises", alt: "Détail d’une assise tapissée" },
  { file: "8d50b1f6-b427-4599-8896-cb1d7cc6c441.JPG", title: "Canapés sur mesure", category: "salons", alt: "Canapés clairs disposés dans un salon" },
  { file: "a1ea41c9-ab25-4f2c-97c5-68197198e799.JPG", title: "Salon aux tons naturels", category: "salons", alt: "Salon clair avec assises et coussins coordonnés" },
  { file: "aba58489-a8c1-45e7-a3d6-385a4ac7e88f.JPG", title: "Salon d’angle", category: "salons", alt: "Canapé d’angle et fauteuils dans une pièce lumineuse" },
  { file: "bc19b637-d492-4b8c-9b63-ff1b3d569aec.JPG", title: "Ensemble de chambre", category: "chambres", alt: "Tête de lit et base tapissées" },
  { file: "c1198a5c-fff6-4332-b415-eb2dd2af34f0.JPG", title: "Lit à tête tapissée", category: "chambres", alt: "Lit avec tête de lit et cadre habillés de tissu" },
  { file: "c503b931-4fd7-41c4-8904-18d5500981c8.JPG", title: "Salon aux couleurs chaudes", category: "salons", alt: "Canapé et fauteuils avec coussins décoratifs" },
  { file: "c8e0835b-b3f8-4c3e-bbbf-67f6d37aea65.JPG", title: "Détail de mobilier", category: "chambres", alt: "Détail d’un ensemble de chambre tapissé" },
  { file: "db87570d-cbf3-4100-8c31-5f7cf27529e6.JPG", title: "Canapés et fauteuils", category: "salons", alt: "Assises coordonnées dans un salon" },
  { file: "e22d5ab5-0922-4c24-afcd-2bd266590ef7.JPG", title: "Fauteuil convertible", category: "assises", alt: "Assise tapissée photographiée en position ouverte" },
  { file: "fa810919-ecea-4874-adec-0f316fb7aadc.JPG", title: "Salon clair", category: "salons", alt: "Canapé clair dans un salon lumineux" }
];

const gallery = document.querySelector("#gallery");
const previousButton = document.querySelector("#gallery-prev");
const nextButton = document.querySelector("#gallery-next");
const galleryStatus = document.querySelector("#gallery-status");
const imagePath = (name) => `public/images/portfolio/${name.replace(".JPG", ".jpg")}`;
function renderProjects(filter = "all") {
  const visible = projects.filter((project) => filter === "all" || project.category === filter);
  gallery.innerHTML = visible.map((project, index) => `<article class="project-card ${index === 0 ? "project-feature" : ""}"><a href="${imagePath(project.file)}" target="_blank" rel="noreferrer" aria-label="Ouvrir la photo : ${project.title}"><img src="${imagePath(project.file)}" alt="${project.alt}" loading="lazy" decoding="async"><span class="project-open" aria-hidden="true">↗</span></a><div class="project-meta"><span>${project.category === "salons" ? "SALONS & CANAPÉS" : project.category === "chambres" ? "TÊTES DE LIT & CHAMBRES" : "ASSISES"}</span><h3>${project.title}</h3></div></article>`).join("");
  gallery.scrollLeft = 0;
  updateCarouselControls();
}
function currentSlideIndex() {
  const cards = [...gallery.querySelectorAll(".project-card")];
  if (!cards.length) return 0;
  const left = gallery.getBoundingClientRect().left;
  return cards.reduce((best, card, index) => {
    const distance = Math.abs(card.getBoundingClientRect().left - left);
    return distance < best.distance ? { index, distance } : best;
  }, { index: 0, distance: Infinity }).index;
}
function updateCarouselControls() {
  const count = gallery.querySelectorAll(".project-card").length;
  const index = currentSlideIndex();
  galleryStatus.textContent = `${String(count ? index + 1 : 0).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
  previousButton.disabled = count < 2 || index === 0;
  nextButton.disabled = count < 2 || index === count - 1;
}
function moveCarousel(direction) {
  const cards = [...gallery.querySelectorAll(".project-card")];
  if (!cards.length) return;
  const index = Math.max(0, Math.min(cards.length - 1, currentSlideIndex() + direction));
  const target = cards[index];
  const left = target.getBoundingClientRect().left - gallery.getBoundingClientRect().left + gallery.scrollLeft;
  gallery.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
renderProjects();
previousButton.addEventListener("click", () => moveCarousel(-1));
nextButton.addEventListener("click", () => moveCarousel(1));
gallery.addEventListener("scroll", () => requestAnimationFrame(updateCarouselControls), { passive: true });
gallery.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveCarousel(event.key === "ArrowRight" ? 1 : -1);
  }
});
document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach((item) => { item.classList.toggle("active", item === button); item.setAttribute("aria-pressed", String(item === button)); });
  renderProjects(button.dataset.filter);
}));
document.querySelectorAll("[data-gallery-filter]").forEach((tile) => tile.addEventListener("click", () => {
  const filterButton = document.querySelector(`.filter[data-filter="${tile.dataset.galleryFilter}"]`);
  if (filterButton) {
    document.querySelectorAll(".filter").forEach((item) => { item.classList.toggle("active", item === filterButton); item.setAttribute("aria-pressed", String(item === filterButton)); });
    renderProjects(tile.dataset.galleryFilter);
  }
}));

const form = document.querySelector("#quote-form");
const errorMessage = document.querySelector("#form-error");
const config = window.ELITE_MOB_CONFIG || {};
const contactDetails = document.querySelector("#contact-details");
const contactRows = [
  ["Showroom", config.showroomAddress], ["Horaires", config.showroomHours],
  ["Téléphone", config.phone], ["E-mail", config.email]
].filter(([, value]) => String(value || "").trim());
if (contactRows.length) {
  contactDetails.replaceChildren(...contactRows.map(([label, value]) => {
    const row = document.createElement("span");
    row.textContent = `${label} : ${value}`;
    return row;
  }));
}
const furniture = document.querySelector("#furniture");
const dimensions = {
  "Canapé": ["Largeur du canapé", "Profondeur du canapé", "Hauteur totale"],
  "Salon": ["Largeur de l’ensemble", "Profondeur de l’ensemble", "Hauteur totale"],
  "Fauteuil": ["Largeur du fauteuil", "Profondeur du fauteuil", "Hauteur totale"],
  "Chaise": ["Largeur de l’assise", "Profondeur de l’assise", "Hauteur totale"],
  "Banquette": ["Largeur de la banquette", "Profondeur de la banquette", "Hauteur totale"],
  "Autre": ["Largeur du meuble", "Profondeur du meuble", "Hauteur totale"]
};
function updateFurnitureFields() {
  const type = furniture.value;
  ["width", "depth", "height"].forEach((axis, index) => {
    document.querySelector(`[data-dimension="${axis}"]`).textContent = dimensions[type]?.[index] || ["Largeur", "Profondeur", "Hauteur"][index];
  });
  const quantity = form.elements.quantity;
  quantity.placeholder = type === "Chaise" ? "Ex. 6 chaises" : type === "Banquette" ? "Ex. 2 banquettes" : type === "Salon" ? "Ex. 1 salon" : "Ex. 1 meuble";
}
furniture.addEventListener("change", updateFurnitureFields);
updateFurnitureFields();
form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";
  if (!form.reportValidity()) {
    errorMessage.textContent = "Vérifiez les champs signalés et votre accord avant de continuer.";
    form.querySelector(":invalid")?.focus();
    return;
  }
  if (!/^\d{8,15}$/.test(config.whatsappNumber || "")) {
    errorMessage.textContent = "Le numéro WhatsApp d’Elite Mob n’est pas encore renseigné. Vous pouvez garder votre demande prête et contacter l’atelier dès que ses coordonnées seront ajoutées.";
    errorMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const data = new FormData(form);
  const labels = [
    ["name", "Nom"], ["phone", "Téléphone / WhatsApp"], ["city", "Ville"], ["furniture", "Meuble"],
    ["request", "Demande"], ["quantity", "Quantité"], ["width", "Largeur (cm)"], ["depth", "Profondeur (cm)"],
    ["height", "Hauteur (cm)"], ["otherMeasures", "Autres mesures"], ["material", "Matière / finition"], ["description", "Projet"]
  ];
  const lines = ["Bonjour Elite Mob, je souhaite demander un devis.", ""];
  labels.forEach(([key, label]) => { const value = String(data.get(key) || "").trim(); if (value) lines.push(`${label} : ${value}`); });
  if (data.get("reference")?.name) lines.push("\nJ’ajouterai ma photo de référence directement dans WhatsApp.");
  lines.push("", "J’accepte d’être recontacté(e) au sujet de cette demande.");
  window.open(`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
});

const menuButton = document.querySelector(".menu-toggle");
const visitDialog = document.querySelector("#visit-dialog");
const openVisitButton = document.querySelector("#open-visit");
const closeVisitButton = document.querySelector(".dialog-close");
const fullscreenButton = document.querySelector(".fullscreen-button");
const previewVideo = document.querySelector(".visit-frame video");
const largeVisitVideo = document.querySelector("#visit-video-large");
previewVideo.addEventListener("error", () => {
  document.querySelector(".visit-frame .video-fallback").hidden = false;
});
if (previewVideo.error) document.querySelector(".visit-frame .video-fallback").hidden = false;
openVisitButton.addEventListener("click", () => {
  previewVideo.pause();
  visitDialog.showModal();
  closeVisitButton.focus();
});
closeVisitButton.addEventListener("click", () => visitDialog.close());
fullscreenButton.addEventListener("click", async () => {
  if (largeVisitVideo.webkitEnterFullscreen) {
    largeVisitVideo.webkitEnterFullscreen();
  } else if (document.fullscreenElement === largeVisitVideo) {
    await document.exitFullscreen();
  } else if (largeVisitVideo.requestFullscreen) {
    await largeVisitVideo.requestFullscreen();
  }
});
visitDialog.addEventListener("click", (event) => {
  if (event.target === visitDialog) visitDialog.close();
});
visitDialog.addEventListener("close", () => {
  largeVisitVideo.pause();
  largeVisitVideo.currentTime = 0;
  openVisitButton.focus();
});
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  document.querySelector(".navigation").classList.toggle("open", open);
});
document.querySelectorAll(".navigation a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  document.querySelector(".navigation").classList.remove("open");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
const whatsappButton = document.querySelector(".whatsapp-float");
if (/^\d{8,15}$/.test(config.whatsappNumber || "")) {
  whatsappButton.href = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent("Bonjour Elite Mob, je souhaite obtenir des renseignements.")}`;
  whatsappButton.target = "_blank";
  whatsappButton.rel = "noopener noreferrer";
}
whatsappButton.addEventListener("click", (event) => {
  if (!/^\d{8,15}$/.test(config.whatsappNumber || "")) {
    event.preventDefault();
    document.querySelector("#devis").scrollIntoView({ behavior: "smooth" });
    errorMessage.textContent = "Le numéro WhatsApp reste à configurer dans config.js avant la mise en ligne.";
  }
});
