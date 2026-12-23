/**
 * EX29 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const STUDENTS_BY_PAGE = {
  1: [
    { index: 1, id: "2251172001", name: "Nguyễn Văn An", className: "64KTPM1", score: "8.6", passed: true },
    { index: 2, id: "2251172002", name: "Trần Thị Bình", className: "64KTPM1", score: "7.9", passed: true },
    { index: 3, id: "2251172003", name: "Lê Hoàng Cường", className: "64KTPM2", score: "6.5", passed: true },
    { index: 4, id: "2251172004", name: "Phạm Minh Dũng", className: "64KTPM2", score: "4.2", passed: false },
    { index: 5, id: "2251172005", name: "Hoàng Thu Hà", className: "64CNTT1", score: "9.1", passed: true },
  ],
  2: [
    { index: 6, id: "2251172006", name: "Vũ Đức Huy", className: "64CNTT1", score: "8.0", passed: true },
    { index: 7, id: "2251172007", name: "Đặng Mai Hương", className: "64KTPM1", score: "9.2", passed: true },
    { index: 8, id: "2251172008", name: "Bùi Quốc Khánh", className: "64HTTT1", score: "4.8", passed: false },
    { index: 9, id: "2251172009", name: "Đỗ Lan Anh", className: "64KTPM2", score: "7.5", passed: true },
    { index: 10, id: "2251172010", name: "Ngô Quang Minh", className: "64CNTT1", score: "8.3", passed: true },
  ],
  3: [
    { index: 11, id: "2251172011", name: "Dương Thảo Nhi", className: "64KTPM1", score: "8.8", passed: true },
    { index: 12, id: "2251172012", name: "Lý Hoàng Phúc", className: "64HTTT1", score: "4.5", passed: false },
    { index: 13, id: "2251172013", name: "Tạ Ngọc Quỳnh", className: "64KTPM2", score: "7.8", passed: true },
    { index: 14, id: "2251172014", name: "Trịnh Văn Sơn", className: "64CNTT1", score: "6.8", passed: true },
    { index: 15, id: "2251172015", name: "Phan Khánh Vy", className: "64KTPM1", score: "9.5", passed: true },
  ],
};

const TOTAL_PAGES = Object.keys(STUDENTS_BY_PAGE).length;
const tableBody = document.getElementById("student-table-body");
const pagination = document.getElementById("student-pagination");
const pagePrev = document.getElementById("page-prev");
const pageNext = document.getElementById("page-next");

let currentPage = 1;

const createCell = (text) => {
  const td = document.createElement("td");
  td.textContent = String(text);
  return td;
};

const syncNavState = (itemEl, isDisabled) => {
  itemEl.classList.toggle("disabled", isDisabled);
  const link = itemEl.querySelector(".page-link");
  if (!link) return;
  if (isDisabled) {
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
  } else {
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
  }
};

const renderPage = (page) => {
  currentPage = page;
  const rows = STUDENTS_BY_PAGE[page] || [];

  tableBody.innerHTML = "";
  rows.forEach((student) => {
    const tr = document.createElement("tr");
    tr.appendChild(createCell(student.index));
    tr.appendChild(createCell(student.id));
    tr.appendChild(createCell(student.name));
    tr.appendChild(createCell(student.className));
    tr.appendChild(createCell(student.score));

    const statusTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = student.passed ? "badge theme-success" : "badge theme-warning";
    badge.textContent = student.passed ? "Đạt" : "Thi lại";
    statusTd.appendChild(badge);
    tr.appendChild(statusTd);

    tableBody.appendChild(tr);
  });

  pagination.querySelectorAll(".page-item").forEach((item) => {
    const link = item.querySelector(".page-link");
    const target = link ? link.dataset.page : "";
    if (target === String(page)) {
      item.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else if (/^\d+$/.test(target)) {
      item.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  syncNavState(pagePrev, page <= 1);
  syncNavState(pageNext, page >= TOTAL_PAGES);
};

if (pagination && tableBody) {
  pagination.addEventListener("click", (event) => {
    const link = event.target.closest(".page-link");
    if (!link) return;
    event.preventDefault();

    const target = link.dataset.page;
    if (target === "prev" && currentPage > 1) {
      renderPage(currentPage - 1);
    } else if (target === "next" && currentPage < TOTAL_PAGES) {
      renderPage(currentPage + 1);
    } else if (/^\d+$/.test(target)) {
      renderPage(Number(target));
    }
  });
}
