const clubForm = document.getElementById("club-form");
const submitAlert = document.getElementById("submit-alert");

clubForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!clubForm.checkValidity()) {
    event.stopPropagation();
    clubForm.classList.add("was-validated");
    submitAlert.classList.add("d-none");
    return;
  }

  clubForm.classList.add("was-validated");
  const fullName = document.getElementById("full-name").value.trim();
  const studentId = document.getElementById("student-id").value.trim();
  const selectedClass = document.getElementById("class-select").value;

  submitAlert.textContent = `Đăng ký thành công! Chào mừng ${fullName} (${studentId} — ${selectedClass}) tham gia CLB Lập trình Web.`;
  submitAlert.classList.remove("d-none");
});

clubForm.addEventListener("reset", () => {
  clubForm.classList.remove("was-validated");
  submitAlert.classList.add("d-none");
});
