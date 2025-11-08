
# Hướng theo nhu cầu & năng lực — Website tương tác (React + Vite + Tailwind + Framer Motion)

## Chạy trên máy
```bash
npm install
npm run dev
```

## Build & deploy lên Vercel
1) Push thư mục này lên GitHub (hoặc nạp trực tiếp trên Vercel).
2) Trên Vercel: New Project → Import repo → Framework: **Vite** → Build command `npm run build` → Output dir `dist`.

## Ảnh thật (không dùng AI)
Đặt ảnh **thật** vào thư mục `public/images/` với các tên:
- `hero.jpg` — ảnh nền trang Giới thiệu (bối cảnh lịch sử / nông nghiệp / công nghiệp Việt Nam).
- `capacity.jpg` — ảnh về lao động, nhà máy, trường học.
- `needs.jpg` — ảnh xã hội văn minh / dịch vụ công / đời sống.
- `journey.jpg` — ảnh công nghiệp hóa, khoa học kỹ thuật.
- `conclusion.jpg` — ảnh Việt Nam hiện đại / hội nhập / cộng đồng.

> Bạn có thể dùng ảnh tư liệu lịch sử / ảnh chụp đời thật. Màu sắc sẽ được tông trầm triết học nhờ lớp overlay đã cấu hình sẵn.

## Màu & cảm giác “triết học”
- Nền: `#0B0E13` (charcoal), `#12161C` (onyx).
- Điểm nhấn: `#D4A373` (amber), `#E7B24B` (gold).
- Chữ: `sand` (ngà giấy, ấm, dễ đọc).

## Hiệu ứng “sịn” đã có
- Smooth scroll với **Lenis**
- Xuất hiện mượt với **Framer Motion** (whileInView).
- Glass + viền vàng, bóng đổ êm ái cho các card.
- Header dính + chuyển màu.

Bạn chỉ cần thay ảnh thật và (nếu muốn) chỉnh chữ trong các page `src/pages/*.jsx`.
