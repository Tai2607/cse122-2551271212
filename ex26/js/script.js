/**
 * EX26 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

if (frmClb && ketQua) {
  frmClb.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!frmClb.checkValidity()) {
      frmClb.reportValidity();
      ketQua.classList.add("d-none");
      return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const selectedSkill = frmClb.querySelector('input[name="kn"]:checked');
    const kyNang = selectedSkill ? selectedSkill.value : "HTML5 / CSS3";

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
  });

  frmClb.addEventListener("reset", () => {
    ketQua.textContent = "";
    ketQua.classList.add("d-none");
  });

  frmClb.addEventListener("input", () => {
    if (!ketQua.classList.contains("d-none")) {
      ketQua.classList.add("d-none");
    }
  });
}
