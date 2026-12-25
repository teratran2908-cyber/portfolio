# Portfolio Người Mẫu Ảnh — Tera Trần (Trần Hương Ly)

Website portfolio cá nhân mang phong cách **tạp chí thời trang kỹ thuật số (Digital Fashion Magazine)** và **triển lãm nhiếp ảnh tương tác**, toàn bộ nội dung bằng tiếng Việt.

## Điểm nổi bật
- **Trang chủ 8 chương**: Mở đầu bằng chuỗi ảnh toàn màn hình, vào thẳng thư viện bộ ảnh, chương điểm nhấn tỷ lệ, tuyên ngôn hình ảnh, giới thiệu cá nhân bất đối xứng, hồ sơ thông số (comp card có sao chép nhanh), danh mục lĩnh vực hợp tác tương tác và biểu mẫu đặt lịch.
- **Thư viện 12 bộ ảnh (chỉ 1 ảnh bìa / album)**: Hỗ trợ lọc theo thể loại và chuyển đổi giữa **Lưới tạp chí bất đối xứng** và **Mục lục danh sách** (kèm ảnh bìa nổi khi rê chuột).
- **Trang triển lãm chi tiết cho từng album**: 5 bố cục trình bày riêng (`cinematic-full`, `magazine-spread`, `horizontal-reel`, `staggered-gallery`, `diptych-story`), 11 tông màu chủ đề, đầy đủ thông tin concept & ê-kíp.
- **Đa phương tiện & Lightbox**: Hỗ trợ ảnh dọc/ngang, video (`.mp4`/`.webm`), GIF và Animated WebP. Trình xem toàn màn hình hỗ trợ phóng to/thu nhỏ, kéo ảnh, phím tắt (`←` `→` `ESC` `+` `-` `0`) và vuốt trên điện thoại.
- **Trải nghiệm tương tác**: Con trỏ chuột tùy chỉnh trên máy tính, chuyển cảnh mượt, parallax nhẹ, reveal khi cuộn, thanh tiến trình đọc trang và nhạc nền ambient piano có nút bật/tắt.

## Cấu trúc thư mục
```text
tera-tran-portfolio/
├── index.html              # Trang chính
├── favicon.svg             # Biểu tượng tab trình duyệt
├── .nojekyll               # Cấu hình tĩnh cho GitHub Pages
├── css/
│   ├── base.css            # Hệ màu, typography, header, footer, chuyển động nền
│   ├── gallery.css         # Bố cục 8 chương trên Trang chủ & thư viện
│   └── album.css           # Trang chi tiết album, 11 chủ đề màu & Lightbox
├── data/
│   ├── model.js            # Thông tin cá nhân, liên hệ, hero slides, nhạc nền
│   └── albums.js           # Dữ liệu 12 bộ ảnh (dễ dàng thêm/sửa/sắp xếp)
├── js/
│   ├── media.js            # Xử lý ảnh Google Drive/cục bộ, video, GIF, Animated WebP
│   ├── audio.js            # Trình phát nhạc nền (MP3 riêng hoặc Web Audio ambient)
│   ├── animations.js       # Con trỏ tùy chỉnh, reveal, parallax, progress bar
│   ├── lightbox.js         # Trình xem ảnh toàn màn hình
│   └── app.js              # Bộ định tuyến và kết xuất giao diện
└── HUONG_DAN_CAP_NHAT.md   # Hướng dẫn nhanh cách thêm album & thay ảnh
```

## Cách chạy trên máy
Mở trực tiếp tệp `index.html` bằng trình duyệt (Chrome, Edge, Safari, Firefox). Không cần cài đặt Node.js hay bước build.

## Triển khai lên GitHub Pages
1. Vào repository trên GitHub → **Settings** → **Pages**.
2. Ở mục **Build and deployment** → **Source**, chọn **Deploy from a branch**.
3. Chọn nhánh **`main`** và thư mục **`/ (root)`**, sau đó nhấn **Save**.
4. Chờ 1–2 phút và mở đường dẫn `https://<ten-tai-khoan>.github.io/portfolio/`.

Xem thêm chi tiết cách cập nhật nội dung trong [HUONG_DAN_CAP_NHAT.md](./HUONG_DAN_CAP_NHAT.md).
