/**
 * EX17 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const form = document.getElementById("register-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");
const formStatus = document.getElementById("form-status");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(groupId, feedbackId, isValid, message) {
  const group = document.getElementById(groupId);
  const feedback = document.getElementById(feedbackId);

  group.classList.remove("is-valid", "is-invalid");
  if (isValid) {
    group.classList.add("is-valid");
    feedback.textContent = `✓ ${message}`;
  } else {
    group.classList.add("is-invalid");
    feedback.textContent = `✗ ${message}`;
  }
  return isValid;
}

function validateFullname() {
  const value = fullnameInput.value.trim();
  if (!value) {
    return setFieldState("group-fullname", "feedback-fullname", false, "Họ và tên không được để trống");
  }
  if (value.length < 2) {
    return setFieldState("group-fullname", "feedback-fullname", false, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return setFieldState("group-fullname", "feedback-fullname", true, "Hợp lệ");
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    return setFieldState("group-email", "feedback-email", false, "Email không được để trống");
  }
  if (!value.includes("@")) {
    return setFieldState("group-email", "feedback-email", false, "Email không hợp lệ (thiếu ký tự @)");
  }
  if (!EMAIL_REGEX.test(value)) {
    return setFieldState("group-email", "feedback-email", false, "Email không hợp lệ (thiếu tên miền)");
  }
  return setFieldState("group-email", "feedback-email", true, "Hợp lệ");
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length < 6) {
    return setFieldState("group-password", "feedback-password", false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return setFieldState("group-password", "feedback-password", true, "Hợp lệ");
}

function validateConfirmPassword() {
  const value = confirmInput.value;
  if (!value) {
    return setFieldState("group-confirm", "feedback-confirm", false, "Vui lòng nhập lại mật khẩu");
  }
  if (value !== passwordInput.value) {
    return setFieldState("group-confirm", "feedback-confirm", false, "Mật khẩu xác nhận không khớp");
  }
  return setFieldState("group-confirm", "feedback-confirm", true, "Hợp lệ");
}

fullnameInput.addEventListener("blur", validateFullname);
fullnameInput.addEventListener("input", () => {
  if (document.getElementById("group-fullname").classList.contains("is-invalid") || fullnameInput.value.trim()) {
    validateFullname();
  }
});

emailInput.addEventListener("blur", validateEmail);
emailInput.addEventListener("input", () => {
  if (document.getElementById("group-email").classList.contains("is-invalid") || emailInput.value.trim()) {
    validateEmail();
  }
});

passwordInput.addEventListener("blur", validatePassword);
passwordInput.addEventListener("input", () => {
  validatePassword();
  if (confirmInput.value) {
    validateConfirmPassword();
  }
});

confirmInput.addEventListener("blur", validateConfirmPassword);
confirmInput.addEventListener("input", validateConfirmPassword);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const okName = validateFullname();
  const okEmail = validateEmail();
  const okPass = validatePassword();
  const okConfirm = validateConfirmPassword();

  formStatus.className = "form-status";

  if (okName && okEmail && okPass && okConfirm) {
    formStatus.classList.add("is-success");
    formStatus.textContent = `✓ Đăng ký thành công cho tài khoản ${fullnameInput.value.trim()} (${emailInput.value.trim()})!`;
  } else {
    formStatus.classList.add("is-error");
    formStatus.textContent = "✗ Vui lòng sửa các trường thông tin không hợp lệ trước khi đăng ký.";
  }
});
