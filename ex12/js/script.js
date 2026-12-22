/**
 * EX12 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function formatVietnameseWeekday(dateObj) {
  const raw = weekdayFormatter.format(dateObj);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

const displayYear = document.getElementById("display-year");
const displayMonth = document.getElementById("display-month");
const displayDay = document.getElementById("display-day");
const displayWeekday = document.getElementById("display-weekday");
const greetingText = document.getElementById("greeting-text");
const formError = document.getElementById("form-error");

const inputDay = document.getElementById("input-day");
const inputMonth = document.getElementById("input-month");
const inputYear = document.getElementById("input-year");
const dateForm = document.getElementById("date-form");

function getSessionGreeting(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function isValidDate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    return false;
  }
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const candidate = new Date(year, month - 1, day);
  return (
    candidate.getFullYear() === year &&
    candidate.getMonth() === month - 1 &&
    candidate.getDate() === day
  );
}

function renderCalendar(day, month, year) {
  const dateObj = new Date(year, month - 1, day);
  const now = new Date();

  displayYear.textContent = String(dateObj.getFullYear());
  displayMonth.textContent = `Tháng ${dateObj.getMonth() + 1}`;
  displayDay.textContent = String(dateObj.getDate());
  displayWeekday.textContent = formatVietnameseWeekday(dateObj);
  greetingText.textContent = getSessionGreeting(now.getHours());
  formError.textContent = "";
}

function handlePrintCalendar(event) {
  event.preventDefault();

  const day = Number.parseInt(inputDay.value, 10);
  const month = Number.parseInt(inputMonth.value, 10);
  const year = Number.parseInt(inputYear.value, 10);

  if (!isValidDate(day, month, year)) {
    formError.textContent = "Ngày, tháng, năm không hợp lệ. Vui lòng kiểm tra lại!";
    return;
  }

  renderCalendar(day, month, year);
}

function initCalendar() {
  const today = new Date();
  const day = today.getDate();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();

  inputDay.value = day;
  inputMonth.value = month;
  inputYear.value = year;

  renderCalendar(day, month, year);
}

dateForm.addEventListener("submit", handlePrintCalendar);
document.addEventListener("DOMContentLoaded", initCalendar);
