const spotModal = document.getElementById("spotModal");
const modalTitle = document.getElementById("spotModalLabel");
const modalImage = document.getElementById("modalSpotImage");
const modalDuration = document.getElementById("modalSpotDuration");
const modalDesc = document.getElementById("modalSpotDesc");
const bookingMessage = document.getElementById("bookingMessage");
const btnBookNow = document.getElementById("btnBookNow");

let currentSpotTitle = "";

spotModal.addEventListener("show.bs.modal", (event) => {
  const triggerBtn = event.relatedTarget;
  if (!triggerBtn) return;

  currentSpotTitle = triggerBtn.dataset.title || "Chi tiết địa danh";
  modalTitle.textContent = currentSpotTitle;
  modalImage.src = triggerBtn.dataset.image || "";
  modalImage.alt = currentSpotTitle;
  modalDuration.textContent = triggerBtn.dataset.duration || "";
  modalDesc.textContent = triggerBtn.dataset.desc || "";
  bookingMessage.classList.add("d-none");
});

btnBookNow.addEventListener("click", () => {
  bookingMessage.textContent = `Đã ghi nhận yêu cầu đặt tour: ${currentSpotTitle}!`;
  bookingMessage.classList.remove("d-none");
});
