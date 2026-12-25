# Hướng Dẫn Cập Nhật Portfolio Tera Trần

Website được thiết kế để bạn dễ dàng mở rộng không giới hạn số lượng album, ảnh, video và ảnh động mà **không cần chỉnh sửa giao diện hay biết lập trình sâu**.

## 1. Cách mở website
Chỉ cần mở trực tiếp tệp `index.html` bằng trình duyệt (Chrome, Edge, Safari, Firefox). Không cần cài đặt Node.js hay công cụ build nào.

## 2. Chỉnh sửa thông tin cá nhân, liên hệ & nhạc nền
Mở tệp `data/model.js`:
- **Thông tin cá nhân**: `fullName`, `stageName`, `height`, `weight`, `measurements`, `location`, `bookingStatus`.
- **Liên hệ & mạng xã hội**: `contact.email`, `contact.phone`, `contact.facebook`, `contact.instagram`, `contact.tiktok` (khi để trống `''`, kênh đó sẽ tự ẩn).
- **Ảnh mở đầu Trang chủ**: chỉnh danh sách `heroSlides`.
- **Nhạc nền riêng**: đặt tệp `.mp3` vào thư mục `assets/` rồi điền đường dẫn vào `audio.audioUrl` (ví dụ: `'./assets/nhac-nen.mp3'`). Nếu để trống, website tự phát giai điệu ambient piano nhẹ nhàng bằng Web Audio API.

## 3. Thêm album mới, đổi ảnh bìa hoặc thêm video/GIF
Mở tệp `data/albums.js`:
- **Thêm album mới**: sao chép một mục trong `window.TERA_ALBUMS`, đặt `id` không dấu duy nhất (ví dụ: `'sac-thu-ha-noi'`), cập nhật `order`, `title`, `category`, `year`, `description`, `concept`, `cover`, `media`.
- **Đổi thứ tự hiển thị**: thay đổi số `order` (nhỏ hiện trước).
- **Đổi ảnh bìa độc lập**: chỉnh `cover.driveId` (mã tệp Google Drive) hoặc điền `cover.localSrc` (ví dụ: `'./assets/bia-moi.jpg'`).
- **Thêm video / GIF / Animated WebP vào bên trong album**: thêm phần tử vào mảng `media`:
  ```js
  { type: 'video', localSrc: './assets/clip.mp4', poster: './assets/poster.jpg', caption: 'Hậu trường buổi chụp' },
  { type: 'gif', localSrc: './assets/khoanh-khac.gif', caption: 'Chuyển động nhẹ' },
  { type: 'animated-webp', localSrc: './assets/animation.webp', caption: 'Ảnh động chất lượng cao' },
  ```
- **Chọn bố cục riêng cho từng album** (`layout`):
  - `cinematic-full` — Điện ảnh toàn chiều rộng kết hợp cặp ảnh
  - `magazine-spread` — Trang tạp chí bất đối xứng
  - `horizontal-reel` — Dải cuộn ngang triển lãm
  - `staggered-gallery` — Tường triển lãm sole
  - `diptych-story` — Cặp đôi tự sự xen kẽ khung hình đơn
- **Chọn tông màu album** (`theme`): `nocturne`, `celadon`, `pure`, `fairy`, `meadow`, `crimson`, `vintage`, `spring`, `heritage`, `frost`, `oriental`.
- **Cập nhật tên nhiếp ảnh gia, stylist, makeup**: sửa trong `crew` của từng album.
