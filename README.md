# CSE122 — Bộ 30 Bài Tập Thực Hành Lập Trình Web (`cse122-2551271212`)

## 1. Giới thiệu

Repository lưu trữ trọn bộ **30 bài tập thực hành môn Lập trình Web (CSE122)** của Khoa Công nghệ Thông tin — Trường Đại học Thủy lợi (CSE.TLU), bao gồm 4 chương:

- **Chương 1 (`ex01` – `ex11`):** HTML5 cơ bản, thẻ ngữ nghĩa, danh sách, bảng, biểu mẫu và CSS3 cơ bản.
- **Chương 2 (`ex12` – `ex17`):** JavaScript cơ bản, đối tượng `Date`, sự kiện DOM, thao tác mảng/chuỗi và kiểm tra biểu mẫu bằng RegExp.
- **Chương 3 (`ex18` – `ex24`):** CSS3 nâng cao, CSS Variables (`:root`), CSS Filter/Transform, bố cục Grid 4 vùng, hiệu ứng Hover và bảng giá Pricing.
- **Chương 4 (`ex25` – `ex30`):** Xây dựng giao diện đáp ứng (Responsive) với Bootstrap 6 (`6.0.0-alpha.2`: Navbar Drawer, Grid 12 cột, Form Validation, Card, Dialog, Accordion `<details>`, Carousel scroll-snap, Tabs, Table Pagination, Admin Dashboard).

Mọi bài tập đều tuân thủ:
- Thẻ ngữ nghĩa HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`).
- Bảng màu chuẩn hoá bằng **CSS Variables (`:root`)**, font chữ hỗ trợ đầy đủ tiếng Việt (`Segoe UI`, `Cambria`, `Times New Roman`).
- Toàn bộ thẻ `<img>` khai báo rõ `alt`, `width`, `height` giúp tránh xô lệch bố cục (CLS).
- Tên thư mục và tệp hoàn toàn bằng **tiếng Anh viết thường**, nạp tài nguyên qua đường dẫn tương đối từ `index.html`.

## 2. Cấu trúc thư mục

```text
cse122-2551271212/
├── .gitignore
├── README.md
├── screenshots/          # Ảnh chụp giao diện minh hoạ (ex12 – ex30)
│   ├── ex12.png
│   └── ... ex30.png
├── ex01/                 # Chương 1 — HTML5 Cơ Bản (ex01 – ex11)
│   ├── index.html
│   └── css/
│       └── style.css
├── ...
├── ex12/                 # Chương 2 — JavaScript (ex12 – ex17)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/           # (nếu bài có sử dụng hình ảnh)
├── ...
├── ex18/ ... ex24/       # Chương 3 — CSS3 Nâng Cao
└── ex25/ ... ex30/       # Chương 4 — Bootstrap 6
```

## 3. Cách sử dụng

1. Clone hoặc tải repository về máy:
   ```bash
   git clone https://github.com/Tai2607/cse122-2551271212.git
   cd cse122-2551271212
   ```
2. Mở bất kỳ bài tập nào bằng cách:
   - Mở trực tiếp tệp `exNN/index.html` bằng trình duyệt (Chrome, Edge, Firefox, Cốc Cốc), **hoặc**
   - Mở thư mục bằng **VS Code** và chạy tiện ích **Live Server** trên tệp `exNN/index.html`.
3. Lưu ý: Các bài Chương 4 (`ex25` – `ex30`) nạp Bootstrap 6 (`6.0.0-alpha.2`) qua CDN nên cần kết nối Internet để hiển thị đầy đủ thành phần Bootstrap.

## 4. Danh sách 30 bài tập

### Chương 1 — HTML5 Cơ Bản (`ex01` – `ex11`)
| Bài | Thư mục | Nội dung | Công nghệ chính |
| :-: | :--- | :--- | :--- |
| 01 | `ex01/` | Trang thơ “Bốn mùa” | HTML5, CSS Variables, Flexbox |
| 02 | `ex02/` | Trang quảng cáo tour du lịch | Gradient, Float, Clearfix, Responsive |
| 03 | `ex03/` | Trang giới thiệu Vịnh Hạ Long | Gradient, Drop cap (`::first-letter`), Float |
| 04 | `ex04/` | Trang giới thiệu thành phố Đà Nẵng | Drop cap, Typography, Semantic HTML |
| 05 | `ex05/` | Trang công ty hoa tươi | Bố cục 2 cột, `list-style: square / circle` |
| 06 | `ex06/` | Bảng danh sách món ăn Hà Nội | `<table>`, xen kẽ màu hàng, bố cục 2 cột |
| 07 | `ex07/` | Trang khuyến mãi sản phẩm | Banner, bố cục 2 cột có vạch chia dọc |
| 08 | `ex08/` | Trang tin nhiều chuyên mục | Menu dọc, liên kết neo (`#id`), bài viết |
| 09 | `ex09/` | Trang hồ sơ cá nhân (CV) | CSS Grid 2 cột, avatar CSS, kỹ năng dạng chip |
| 10 | `ex10/` | Trang liên hệ (biểu mẫu HTML) | Form HTML5 (`input`, `select`, `textarea`, `checkbox`) |
| 11 | `ex11/` | Thư viện ảnh Việt Nam | `<figure>`, `<figcaption>`, CSS Grid 3 cột, Dark Mode |

### Chương 2 — JavaScript (`ex12` – `ex17`)
| Bài | Thư mục | Nội dung | Công nghệ chính |
| :-: | :--- | :--- | :--- |
| 12 | `ex12/` | In lịch ngày | `Date`, `getDay()`, `getHours()`, Validate ngày hợp lệ |
| 13 | `ex13/` | Đồng hồ số | `setInterval`, cập nhật chữ số GIF `00.gif`–`09.gif` |
| 14 | `ex14/` | 6 kỳ quan thiên nhiên Việt Nam | CSS Grid 3 cột, Lightbox chi tiết bằng JS |
| 15 | `ex15/` | Máy tính đơn giản | Lưới 4×5, thuật toán Shunting-yard, hỗ trợ bàn phím |
| 16 | `ex16/` | Danh sách việc cần làm (To-do) | Thao tác DOM, bộ đếm động, lưu `localStorage` |
| 17 | `ex17/` | Kiểm tra biểu mẫu đăng ký | Validate RegExp Email, mật khẩu ≥ 6 ký tự, chặn gửi sai |

### Chương 3 — CSS3: Bố Cục & Hiệu Ứng Nâng Cao (`ex18` – `ex24`)
| Bài | Thư mục | Nội dung | Công nghệ chính |
| :-: | :--- | :--- | :--- |
| 18 | `ex18/` | Bài viết “Bông điên điển” kèm danh sách | Drop cap cam, danh sách 2 cột (`columns: 2`) |
| 19 | `ex19/` | Địa danh “Mũi Né – Huyền bí và quyến rũ” | Viền nét đứt cam, `text-shadow`, bố cục 2 cột |
| 20 | `ex20/` | Hiệu ứng ảnh với CSS Filter | 13 nút `filter` / `transform` / SVG `Wave` |
| 21 | `ex21/` | Bố cục trang 4 vùng | CSS Grid `grid-template-areas`, chuyển nội dung JS |
| 22 | `ex22/` | Chế độ Sáng / Tối | CSS Variables `:root` + `.toi`, `transition` mượt |
| 23 | `ex23/` | Thư viện ảnh hiệu ứng Hover | `transform: scale(1.12)`, lớp phủ gradient đen mờ |
| 24 | `ex24/` | Bảng giá 3 gói khoá học (Pricing) | CSS Grid 3 cột, làm nổi bật gói `.hot` |

### Chương 4 — Bootstrap 6 (`ex25` – `ex30`)
| Bài | Thư mục | Nội dung | Công nghệ chính |
| :-: | :--- | :--- | :--- |
| 25 | `ex25/` | Trang du lịch CSE.TLU Travel | Bootstrap 6 Navbar Drawer (`lg:navbar-expand`), Hero, Grid `md:col-4` |
| 26 | `ex26/` | Form đăng ký CLB Lập trình Web | Bootstrap 6 `.form-field`, `.radio`, `.check`, `.alert.theme-success` |
| 27 | `ex27/` | Danh lam thắng cảnh | Bootstrap 6 Card, native `<dialog>` & Accordion `<details>` |
| 28 | `ex28/` | Khám phá điểm đến | Bootstrap 6 Carousel overlay (`scroll-snap`) & Nav Pills Tabs |
| 29 | `ex29/` | Bảng kết quả học tập & Phân trang | Bootstrap 6 `table-responsive`, `data-bs-theme="dark"`, `.badge.theme-*`, phân trang |
| 30 | `ex30/` | Bảng điều khiển quản trị Admin Dashboard | Bootstrap 6 Sidebar (`bg-inverse`), 4 Stat Cards `progress-bar`, List Group |

## 5. Ảnh minh hoạ & Kiểm thử

- **Responsive:** Kiểm thử hiển thị chuẩn trên cả Desktop (`≥ 1024px`), Tablet (`768px`) và Mobile (`375px`).
- **Tương thích trình duyệt:** Chạy ổn định trên Chrome, Microsoft Edge, Firefox và Cốc Cốc.
- **Kiểm tra chất lượng mã:** Không lỗi cú pháp JS (`node --check`), không liên kết ảnh/CSS/JS hỏng, bảng mã UTF-8 chuẩn cho tiếng Việt.

### Demo giao diện Chương 2 — JavaScript (`ex12` – `ex17`)
| Bài 12 — In lịch | Bài 13 — Đồng hồ số | Bài 14 — 6 kỳ quan VN |
| :---: | :---: | :---: |
| ![Demo ex12](screenshots/ex12.png) | ![Demo ex13](screenshots/ex13.png) | ![Demo ex14](screenshots/ex14.png) |

| Bài 15 — Máy tính | Bài 16 — To-do List | Bài 17 — Form Validation |
| :---: | :---: | :---: |
| ![Demo ex15](screenshots/ex15.png) | ![Demo ex16](screenshots/ex16.png) | ![Demo ex17](screenshots/ex17.png) |

### Demo giao diện Chương 3 — CSS3 Nâng Cao (`ex18` – `ex24`)
| Bài 18 — Bông điên điển | Bài 19 — Địa danh Mũi Né | Bài 20 — CSS3 & SVG Filter |
| :---: | :---: | :---: |
| ![Demo ex18](screenshots/ex18.png) | ![Demo ex19](screenshots/ex19.png) | ![Demo ex20](screenshots/ex20.png) |

| Bài 21 — Bố cục 4 vùng | Bài 22 — Chế độ Sáng / Tối | Bài 23 — Hover Zoom |
| :---: | :---: | :---: |
| ![Demo ex21](screenshots/ex21.png) | ![Demo ex22](screenshots/ex22.png) | ![Demo ex23](screenshots/ex23.png) |

| Bài 24 — Bảng giá 3 gói |
| :---: |
| ![Demo ex24](screenshots/ex24.png) |

### Demo giao diện Chương 4 — Bootstrap 6 (`ex25` – `ex30`)
| Bài 25 — CSE.TLU Travel | Bài 26 — Form đăng ký CLB | Bài 27 — Danh lam thắng cảnh |
| :---: | :---: | :---: |
| ![Demo ex25](screenshots/ex25.png) | ![Demo ex26](screenshots/ex26.png) | ![Demo ex27](screenshots/ex27.png) |

| Bài 28 — Carousel & Tabs | Bài 29 — Bảng điểm & Phân trang | Bài 30 — Admin Dashboard |
| :---: | :---: | :---: |
| ![Demo ex28](screenshots/ex28.png) | ![Demo ex29](screenshots/ex29.png) | ![Demo ex30](screenshots/ex30.png) |

## Tác giả

- **Họ và tên:** Trần Anh Tài
- **Mã sinh viên:** `2551271212`
- **Email:** `trananhtai24092007@gmail.com`
- **GitHub:** [https://github.com/Tai2607](https://github.com/Tai2607)
- **Học phần:** CSE122 — Lập trình Web (Khoa CNTT — Trường Đại học Thủy lợi, CSE.TLU)
