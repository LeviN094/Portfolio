# PROJECT CONTEXT: Tom's Layered Portfolio

## 1. Overview

- **Project Name:** Tom's Interactive Portfolio
- **Objective:** Xây dựng một trang web portfolio cá nhân mang phong cách "One-page, Full-page" với hiệu ứng xếp chồng (Stacked Sections/Layered Pinning) để phô diễn kỹ năng xử lý UI/UX nâng cao và tư duy tối ưu hiệu suất của một Frontend Developer.
- **Key Features:**
  - **Layered Pinning:** Các section hiển thị full màn hình (100vh). Khi cuộn, section hiện tại đứng im (pin), section tiếp theo trượt lên đè lên trên.
  - Animations mượt mà, hiệu ứng Text Reveal, Parallax làm mờ chiều sâu.
  - Tối ưu hóa hiệu suất (60FPS), Responsive và chống giật lag trên thiết bị di động.

## 2. Tech Stack

- **Core Framework:** React 18+ (khởi tạo bằng Vite).
- **Animation Engine:** GSAP (sử dụng `@gsap/react` và `ScrollTrigger`).
- **Styling:** Tailwind CSS.
- **Icons:** `lucide-react`.
- **Deployment:** Vercel / Netlify.

## 3. Architecture & Content Strategy

Trang web là một Single Page Application, các section được bọc chung trong một container. Mỗi section chiếm `100vh`, `100vw`.

1. **Hero Section:**
   - Text animation ấn tượng giới thiệu tên và vai trò Frontend Developer.
2. **About Section:**
   - Giới thiệu ngắn gọn tư duy phát triển sản phẩm. Thể hiện cá tính công nghệ (sự yêu thích với môi trường Linux như Fedora/Pop!\_OS, tư duy hệ thống).
3. **Skills Section:**
   - Hiển thị hệ sinh thái công nghệ: Full-stack JavaScript (React, Node.js, Express.js), Desktop App (Electron), Database (Supabase/PostgreSQL) và E-commerce (Shopify).
4. **Projects Section:**
   - Trình bày các dự án nổi bật: Ứng dụng công cụ cho người bán hàng (Shopee/TikTok), Shopify App, và Game 2D.
5. **Contact Section:**
   - Thông tin liên hệ, links (GitHub, LinkedIn) và form gửi tin nhắn.

## 4. Animation Logic (Core)

- Sử dụng `ScrollTrigger.create()` lặp qua từng thẻ `.panel`.
- Thiết lập `pin: true` khi thẻ chạm đỉnh.
- Thiết lập `pinSpacing: false` để các thẻ dưới tiếp tục cuộn lên đè vào thẻ đang bị ghim.
- Quản lý `z-index` tăng dần cho các section từ trên xuống dưới.
- Thêm `box-shadow` ở viền trên của mỗi section để tạo cảm giác 3D khi đè lớp.

## 5. Performance & Optimization Strategy (Quy tắc bắt buộc)

Để đảm bảo hiệu ứng mượt mà trên mọi thiết bị, toàn bộ code phải tuân thủ:

- **Hardware Acceleration (Ép GPU):**
  - Các phần tử cuộn/ghim phải có `will-change: transform;`.
  - Chỉ animate `transform` (`translateY`, `scale`) và `opacity`. Tuyệt đối KHÔNG animate `top`, `margin`, `height`.
  - Sử dụng `force3D: true` trong GSAP tweens.
- **ScrollTrigger Optimization:**
  - Gọi `ScrollTrigger.normalizeScroll(true);` ở file gốc để chống lỗi giật lag do thanh địa chỉ ẩn/hiện trên Mobile Safari/Chrome.
  - Sử dụng `anticipatePin: 1` để GSAP chuẩn bị tính toán ghim từ sớm.
- **React State vs GSAP:**
  - KHÔNG dùng `useState` để lắng nghe sự kiện `onScroll`. Mọi logic cuộn do GSAP nội bộ xử lý.
  - Phải bao bọc tất cả GSAP code trong hook `useGSAP()` (được cung cấp bởi `@gsap/react`) để tự động dọn dẹp memory leak khi component unmount.
- **Responsive Animations (Mobile Fallback):**
  - Bắt buộc dùng `gsap.matchMedia()` để phân tách logic.
  - Trên Mobile (<768px): Giữ hiệu ứng xếp chồng cơ bản, TẮT các hiệu ứng phụ tốn tài nguyên (parallax làm mờ, scale section cũ).
  - Trên Desktop (>=768px): Kích hoạt đầy đủ hiệu ứng chiều sâu (như mờ dần và thu nhỏ nhẹ section đang bị đè).

## 🚀 Cấu trúc thư mục

```
src/
├── components/     # BootLoader, CustomCursor, ScrollProgress
├── sections/       # Hero, About, Skills, Projects, Contact
├── hooks/          # useLayeredScroll, useTextReveal
├── lib/            # gsap.js (plugin registration)
├── data/           # sections.js (all content/config)
├── App.jsx
└── main.jsx
```
