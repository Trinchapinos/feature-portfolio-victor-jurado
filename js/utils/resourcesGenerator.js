import { resources } from "./resources.js";

export default function resourcesGenerator() {
  const contenedorBtns = document.querySelector("#tabs");
  const contenedorPanels = document.querySelector("#tab-panels");

  if (!contenedorBtns || !contenedorPanels) {
    return;
  }

  const resourceBtns = resources.map((resource, index) => {
    return `<button class="tab-button" data-index="${index}">${resource.category}</button>`;
  });
  contenedorBtns.innerHTML = resourceBtns.join("");

  const panels = resources.map((resource, index) => {
    const cardsHTML = resource.items
      .map((item) => {
        return `<article class="resource-card">
  <h3><a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a></h3>
  <p>${item.note}</p>
</article>`;
      })
      .join("");

    return `<div class="tab-panel" data-index="${index}">
  ${cardsHTML}
</div>`;
  });
  contenedorPanels.innerHTML = panels.join("");

  const allBtns = document.querySelectorAll(".tab-button");
  const allPanels = document.querySelectorAll(".tab-panel");

  allBtns[0].classList.add("active");
  allPanels[0].classList.add("active");

  allBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      allBtns.forEach((b) => b.classList.remove("active"));
      allPanels.forEach((panel) => panel.classList.remove("active"));

      btn.classList.add("active");
      const panelActivo = document.querySelector(
        `.tab-panel[data-index="${btn.dataset.index}"]`,
      );
      panelActivo.classList.add("active");
    });
  });
}
