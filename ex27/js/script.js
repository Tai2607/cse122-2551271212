/**
 * EX27 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const dialogEl = document.getElementById("md");
const mdTitle = document.getElementById("mdTitle");
const mdBody = document.getElementById("mdBody");

if (dialogEl && mdTitle && mdBody) {
  dialogEl.addEventListener("show.bs.dialog", (event) => {
    const triggerBtn = event.relatedTarget;
    if (!triggerBtn) return;

    mdTitle.textContent = triggerBtn.dataset.title || "Chi tiết địa danh";
    mdBody.textContent = triggerBtn.dataset.info || "";
  });
}
