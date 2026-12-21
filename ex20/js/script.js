/**
 * EX20 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const toolbar = document.getElementById("filter-toolbar");
const roseImage = document.getElementById("rose-image");

function applyEffect(effectName, activeButton) {
  roseImage.className = `effect-${effectName}`;

  const buttons = toolbar.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => btn.classList.remove("is-active"));
  activeButton.classList.add("is-active");
}

toolbar.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;

  const effectName = button.dataset.effect;
  if (effectName) {
    applyEffect(effectName, button);
  }
});
