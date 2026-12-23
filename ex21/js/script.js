/**
 * EX21 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const TOPICS = {
  html: {
    heading: "Bài tập HTML cơ bản",
    items: [
      {
        label: "Đảo chuỗi",
        prompt: "Thiết kế trang web có nội dung như sau:",
        lines: [
          "Trung Tâm Tin học – ĐH KHTN",
          "Chào mừng các bạn đến với ngôn ngữ HTML",
        ],
      },
      {
        label: "Phân tích chuỗi",
        prompt: "Thực hành cấu trúc tài liệu HTML5 ngữ nghĩa:",
        lines: [
          "Sử dụng header, nav, main, section, aside và footer",
          "Tổ chức mã nguồn sạch sẽ, dễ bảo trì và chuẩn SEO",
        ],
      },
      {
        label: "Tìm và thay thế",
        prompt: "Thực hành danh sách, bảng và biểu mẫu HTML5:",
        lines: [
          "Kết hợp ul/ol, table và form có nhãn label rõ ràng",
          "Đảm bảo hiển thị chính xác tiếng Việt với UTF-8",
        ],
      },
    ],
  },
  js: {
    heading: "Bài tập Ngôn ngữ JavaScript",
    items: [
      {
        label: "Biến & Toán tử",
        prompt: "Thực hành khai báo biến let/const và xử lý phép toán:",
        lines: [
          "Viết hàm tính toán biểu thức số học trong trình duyệt",
          "Kiểm tra dữ liệu nhập hợp lệ trước khi xử lý",
        ],
      },
      {
        label: "Sự kiện DOM",
        prompt: "Bắt sự kiện click, submit và cập nhật giao diện động:",
        lines: [
          "Sử dụng addEventListener để tách biệt hoàn toàn JS khỏi HTML",
          "Thay đổi nội dung không cần tải lại trang",
        ],
      },
      {
        label: "Biểu thức chính quy",
        prompt: "Kiểm tra định dạng Email và mật khẩu bằng RegExp:",
        lines: [
          "Hiển thị thông báo lỗi màu đỏ ngay bên dưới ô nhập sai",
          "Chặn gửi biểu mẫu khi dữ liệu chưa đạt yêu cầu",
        ],
      },
    ],
  },
  objects: {
    heading: "Các đối tượng trong JavaScript",
    items: [
      {
        label: "Đối tượng Date",
        prompt: "Làm việc với ngày tháng và thời gian hệ thống:",
        lines: [
          "Hiển thị tờ lịch ngày và đồng hồ số cập nhật mỗi giây",
          "Tự động đổi lời chào buổi sáng / chiều / tối",
        ],
      },
      {
        label: "Đối tượng String",
        prompt: "Các phương thức xử lý chuỗi thông dụng:",
        lines: [
          "trim(), split(), replace(), includes() và slice()",
          "Chuẩn hoá dữ liệu nhập từ biểu mẫu người dùng",
        ],
      },
      {
        label: "Đối tượng Array",
        prompt: "Quản lý danh sách bằng mảng trong JavaScript:",
        lines: [
          "push(), filter(), map() để thêm, xoá và lọc công việc",
          "Lưu trữ trạng thái danh sách vào localStorage",
        ],
      },
    ],
  },
  css: {
    heading: "CSS và bố cục hiện đại",
    items: [
      {
        label: "CSS Grid 4 vùng",
        prompt: "Chia bố cục trang bằng grid-template-areas:",
        lines: [
          "Banner trên cùng · Menu dọc bên trái · Nội dung ở giữa · Quảng cáo bên phải",
          "Tự động gộp về 1 cột gọn gàng trên màn hình điện thoại",
        ],
      },
      {
        label: "CSS Variables",
        prompt: "Quản lý bảng màu linh hoạt bằng biến :root:",
        lines: [
          "Hỗ trợ chuyển đổi mượt mà giữa giao diện Sáng và Tối",
          "Giảm lặp mã và dễ dàng đồng bộ màu toàn trang",
        ],
      },
      {
        label: "CSS Filter & Hover",
        prompt: "Tạo hiệu ứng thị giác hiện đại không cần thư viện ngoài:",
        lines: [
          "Kết hợp filter, transform và transition mượt mà",
          "Tăng trải nghiệm tương tác cho thư viện ảnh và thẻ sản phẩm",
        ],
      },
    ],
  },
};

const sidebarMenu = document.getElementById("sidebar-menu");
const contentHeading = document.getElementById("content-heading");
const subMenuList = document.getElementById("sub-menu-list");
const exerciseBox = document.getElementById("exercise-box");

let currentTopic = "html";

const renderExercise = (topicKey, subIndex) => {
  const topic = TOPICS[topicKey];
  const item = topic.items[subIndex] || topic.items[0];

  exerciseBox.innerHTML = "";

  const promptEl = document.createElement("p");
  promptEl.className = "exercise-prompt";
  promptEl.textContent = item.prompt;

  const previewEl = document.createElement("div");
  previewEl.className = "exercise-preview";
  item.lines.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    previewEl.appendChild(p);
  });

  exerciseBox.appendChild(promptEl);
  exerciseBox.appendChild(previewEl);
};

const renderTopic = (topicKey) => {
  currentTopic = topicKey;
  const topic = TOPICS[topicKey];
  contentHeading.textContent = topic.heading;

  subMenuList.innerHTML = "";
  topic.items.forEach((item, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `sub-link${index === 0 ? " is-active" : ""}`;
    btn.dataset.sub = String(index);
    btn.setAttribute("aria-pressed", String(index === 0));
    btn.textContent = item.label;
    li.appendChild(btn);
    subMenuList.appendChild(li);
  });

  renderExercise(topicKey, 0);
};

sidebarMenu.addEventListener("click", (event) => {
  const btn = event.target.closest(".menu-item");
  if (!btn) return;

  sidebarMenu.querySelectorAll(".menu-item").forEach((el) => {
    el.classList.remove("is-active");
    el.setAttribute("aria-pressed", "false");
  });
  btn.classList.add("is-active");
  btn.setAttribute("aria-pressed", "true");
  renderTopic(btn.dataset.topic);
});

subMenuList.addEventListener("click", (event) => {
  const btn = event.target.closest(".sub-link");
  if (!btn) return;

  subMenuList.querySelectorAll(".sub-link").forEach((el) => {
    el.classList.remove("is-active");
    el.setAttribute("aria-pressed", "false");
  });
  btn.classList.add("is-active");
  btn.setAttribute("aria-pressed", "true");
  renderExercise(currentTopic, Number(btn.dataset.sub));
});
