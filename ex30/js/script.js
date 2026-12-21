const adminMenu = document.getElementById("admin-menu");
const dashboardHeading = document.getElementById("dashboard-heading");
const btnExport = document.getElementById("btn-export");
const exportToastBox = document.getElementById("export-toast-box");

adminMenu.addEventListener("click", (event) => {
  const link = event.target.closest(".nav-link");
  if (!link) return;
  event.preventDefault();

  adminMenu.querySelectorAll(".nav-link").forEach((item) => {
    item.classList.remove("active", "text-white");
    item.classList.add("text-white-50");
  });

  link.classList.add("active", "text-white");
  link.classList.remove("text-white-50");
  dashboardHeading.textContent = link.dataset.section || "Bảng điều khiển";
});

btnExport.addEventListener("click", () => {
  const timestamp = new Date().toLocaleTimeString("vi-VN");
  exportToastBox.textContent = `Đã xuất báo cáo tổng hợp tiến độ lớp học lúc ${timestamp}.`;
  exportToastBox.classList.remove("d-none");
});
