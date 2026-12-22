/**
 * EX30 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const adminMenu = document.getElementById("admin-menu");
const dashboardHeading = document.getElementById("dashboard-heading");
const btnAddTask = document.getElementById("btn-add-task");
const actionNotice = document.getElementById("action-notice");

if (adminMenu && dashboardHeading) {
  adminMenu.addEventListener("click", (event) => {
    const link = event.target.closest(".nav-link");
    if (!link) return;
    event.preventDefault();

    adminMenu.querySelectorAll(".nav-link").forEach((item) => {
      item.classList.remove("active", "bg-primary", "rounded");
      item.classList.add("fg-opacity-50");
      item.removeAttribute("aria-current");
    });

    link.classList.add("active", "bg-primary", "rounded");
    link.classList.remove("fg-opacity-50");
    link.setAttribute("aria-current", "page");
    dashboardHeading.textContent = link.dataset.section || "Bảng điều khiển học phần Web";
  });
}

if (btnAddTask && actionNotice) {
  btnAddTask.addEventListener("click", () => {
    const timestamp = new Date().toLocaleTimeString("vi-VN");
    actionNotice.textContent = `Đã mở biểu mẫu tạo bài tập mới lúc ${timestamp}.`;
    actionNotice.classList.remove("d-none");
  });
}
