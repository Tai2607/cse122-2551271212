const STUDENTS_BY_PAGE = {
  1: [
    { index: 1, id: "2251060001", name: "Nguyễn Văn An", className: "67CNTT1", score: "8.5", passed: true },
    { index: 2, id: "2251060002", name: "Trần Thị Bình", className: "67CNTT1", score: "7.0", passed: true },
    { index: 3, id: "2251060003", name: "Lê Minh Cường", className: "67CNTT2", score: "5.5", passed: false },
    { index: 4, id: "2251060004", name: "Phạm Thu Dung", className: "67KTPM1", score: "9.0", passed: true },
    { index: 5, id: "2251060005", name: "Hoàng Gia Hân", className: "67KTPM1", score: "6.5", passed: true },
  ],
  2: [
    { index: 6, id: "2251060006", name: "Vũ Đức Huy", className: "67CNTT1", score: "8.0", passed: true },
    { index: 7, id: "2251060007", name: "Đặng Mai Hương", className: "67CNTT2", score: "9.2", passed: true },
    { index: 8, id: "2251060008", name: "Bùi Quốc Khánh", className: "67HTTT1", score: "4.8", passed: false },
    { index: 9, id: "2251060009", name: "Đỗ Lan Anh", className: "67KTPM2", score: "7.5", passed: true },
    { index: 10, id: "2251060010", name: "Ngô Quang Minh", className: "67CNTT1", score: "8.3", passed: true },
  ],
  3: [
    { index: 11, id: "2251060011", name: "Dương Thảo Nhi", className: "67KTPM1", score: "8.8", passed: true },
    { index: 12, id: "2251060012", name: "Lý Hoàng Phúc", className: "67HTTT1", score: "5.0", passed: false },
    { index: 13, id: "2251060013", name: "Tạ Ngọc Quỳnh", className: "67CNTT2", score: "7.8", passed: true },
    { index: 14, id: "2251060014", name: "Trịnh Văn Sơn", className: "67KTPM2", score: "6.8", passed: true },
    { index: 15, id: "2251060015", name: "Phan Khánh Vy", className: "67CNTT1", score: "9.5", passed: true },
  ],
};

const TOTAL_PAGES = Object.keys(STUDENTS_BY_PAGE).length;
const tableBody = document.getElementById("student-table-body");
const pagination = document.getElementById("student-pagination");
const pagePrev = document.getElementById("page-prev");
const pageNext = document.getElementById("page-next");

let currentPage = 1;

function renderPage(page) {
  currentPage = page;
  const rows = STUDENTS_BY_PAGE[page] || [];

  tableBody.innerHTML = "";
  rows.forEach((student) => {
    const tr = document.createElement("tr");

    const badgeClass = student.passed ? "badge bg-success px-3 py-2" : "badge bg-warning text-dark px-3 py-2";
    const badgeLabel = student.passed ? "Đạt" : "Thi lại";

    const createCell = (text, className) => {
      const td = document.createElement("td");
      if (className) td.className = className;
      td.textContent = String(text);
      return td;
    };

    tr.appendChild(createCell(student.index, "ps-3"));
    tr.appendChild(createCell(student.id));
    tr.appendChild(createCell(student.name));
    tr.appendChild(createCell(student.className));
    tr.appendChild(createCell(student.score, "text-center"));

    const statusTd = document.createElement("td");
    statusTd.className = "text-center";
    const badge = document.createElement("span");
    badge.className = badgeClass;
    badge.textContent = badgeLabel;
    statusTd.appendChild(badge);
    tr.appendChild(statusTd);

    tableBody.appendChild(tr);
  });

  pagination.querySelectorAll(".page-item").forEach((item) => {
    const link = item.querySelector(".page-link");
    const target = link ? link.dataset.page : "";
    if (target === String(page)) {
      item.classList.add("active");
      item.setAttribute("aria-current", "page");
    } else if (/^\d+$/.test(target)) {
      item.classList.remove("active");
      item.removeAttribute("aria-current");
    }
  });

  pagePrev.classList.toggle("disabled", page <= 1);
  pageNext.classList.toggle("disabled", page >= TOTAL_PAGES);
}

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
