# ViLaB website – V2

Bản thiết kế lại (phiên bản 2) của website Hội Trí thức Việt Nam tại Vương quốc Bỉ
và Đại công quốc Luxembourg (ViLaB). Toàn bộ nội dung được lấy từ bản Google Sites
hiện tại (thư mục `PUBLISHED`), sắp xếp lại thành một website tĩnh gọn nhẹ,
không cần build tool, có thể mở trực tiếp hoặc đưa lên bất kỳ hosting tĩnh nào
(GitHub Pages, Netlify, Cloudflare Pages, cPanel…).

## Cấu trúc

| Tệp | Nội dung |
|---|---|
| `index.html` | Trang chủ: giới thiệu, lĩnh vực chuyên môn, hội thảo 2026, hoạt động nổi bật, Ban chấp hành, lối tắt |
| `en.html`, `fr.html` | Trang giới thiệu tiếng Anh / tiếng Pháp (bản rút gọn của trang chủ) |
| `ban-chap-hanh.html` | Ban chấp hành, Ban quản trị, Thành viên sáng lập |
| `hoat-dong.html` | Dòng thời gian hoạt động của hội + ảnh |
| `thanh-vien.html` | Danh sách thành viên (93 người) có ô tìm kiếm không dấu |
| `dieu-le.html` | Điều lệ hội (nhúng PDF từ Google Drive) |
| `tin-tuc.html` | Facebook timeline, LinkedIn feed (Elfsight), báo chí đưa tin |
| `hoi-thao.html` | Giới thiệu Hội thảo Việt Nam – EU 07/03/2026 (tiếng Việt) |
| `workshop-en.html` | Cùng nội dung hội thảo bằng tiếng Anh |
| `chuong-trinh.html` | Chương trình dự kiến: 4 phiên, 21 diễn giả, tiểu sử mở rộng |
| `assets/css/style.css` | Toàn bộ giao diện (màu thương hiệu navy `#0B1F3F` / cam `#F28C1C`) |
| `assets/js/main.js` | Menu di động, menu thả xuống, đánh dấu trang hiện tại, tìm kiếm thành viên |
| `assets/img/` | Ảnh đã đổi tên dễ đọc và thu nhỏ: `board/`, `speakers/`, `activities/`, `workshop/` |

## Chạy thử

```bash
cd V2 && python3 -m http.server 8765
```

Mở <http://localhost:8765>. (Các phần nhúng Facebook, LinkedIn, Google Drive và
Google Maps cần kết nối Internet.)

## Cập nhật nội dung

* **Thành viên mới**: thêm một dòng `<tr>` vào `<tbody>` trong `thanh-vien.html`
  và tăng số ở ô đếm / trang chủ nếu muốn.
* **Diễn giả / chương trình**: mỗi diễn giả là một khối `<article class="speaker">`
  trong `chuong-trinh.html`; tiểu sử nằm trong `<details>`.
* **Hoạt động mới**: thêm một `<li>` vào đầu `<ol class="timeline">` trong `hoat-dong.html`.
* **Menu ngôn ngữ** (`li.lang-menu`) nằm trong header của mọi trang, trỏ tới `index.html`, `en.html`, `fr.html`.
* **Header / footer** được lặp lại trong từng tệp HTML; khi đổi menu hãy sửa
  đồng bộ ở tất cả các trang (tìm chuỗi `class="nav"` và `class="site-footer"`).
* Các liên kết ngoài (Google Form đăng ký, PDF điều lệ, Facebook, LinkedIn,
  email) giữ nguyên như bản hiện tại.

## Lưu ý

* Font chữ *Be Vietnam Pro* tải từ Google Fonts; nếu không có mạng, trình duyệt
  dùng font hệ thống.
* Hội thảo 07/03/2026 vẫn được trình bày là sự kiện có đăng ký như bản gốc;
  sau khi sự kiện diễn ra nên cập nhật lại phần này (ví dụ đổi thành "đã diễn ra"
  và thêm ảnh/tổng kết).
