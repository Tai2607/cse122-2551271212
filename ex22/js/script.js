/**
 * EX22 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const STORAGE_KEY = "cse122_ex22_theme";
const themeToggle = document.getElementById("theme-toggle");
const statusText = document.getElementById("status-text");

const applyTheme = (isDark) => {
  document.body.classList.toggle("toi", isDark);
  themeToggle.checked = isDark;
  themeToggle.setAttribute("aria-checked", String(isDark));
  statusText.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
};

const initTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light") {
      applyTheme(false);
      return;
    }
  } catch {
    // Bỏ qua lỗi truy cập localStorage
  }
  applyTheme(true);
};

themeToggle.addEventListener("change", () => {
  const isDark = themeToggle.checked;
  applyTheme(isDark);
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Bỏ qua lỗi lưu localStorage
  }
});

initTheme();
