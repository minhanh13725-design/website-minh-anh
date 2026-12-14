# Website cá nhân – Hoàng Thị Minh Anh

Đồ án học phần **Thiết kế và phát triển ứng dụng Web** – Trường Đại học Hải Phòng.

🌐 Xem trực tiếp:

- GitHub Pages: **https://minhanh13725-design.github.io/website-minh-anh/**
- Firebase Hosting: **https://website-minh-anh-13725.web.app**

Website gồm 5 trang, viết bằng HTML, CSS và JavaScript thuần:

| Trang | Tệp |
|---|---|
| Trang chủ | `index.html` |
| Giới thiệu bản thân | `gioi-thieu.html` |
| Trường THPT Lê Hồng Phong | `truong-thpt.html` |
| Sở thích (du lịch, đi cà phê, chơi game) | `so-thich.html` |
| Liên hệ | `lien-he.html` |

## Cấu trúc thư mục

Toàn bộ website nằm trong thư mục `Minhanh/`:

```
css/style.css     Giao diện dùng chung cho 5 trang
js/main.js        Menu điện thoại, nút lên đầu trang, hiệu ứng cuộn, kiểm tra form liên hệ
js/ky-niem.js     Thẻ kỷ niệm du lịch: video khi di chuột, xem ảnh phóng to, sắp xếp theo thời gian
js/video-truong.js Video phóng sự 60 năm trường: tự phát (tắt tiếng) khi lướt tới, tự dừng khi lướt qua
images/           Ảnh và video
```

## Chạy thử

Dùng tiện ích Live Server trong VS Code để mở `Minhanh/index.html` (video YouTube không phát khi mở file bằng cách nháy đúp).

Đưa lên Firebase: chạy `npx firebase-tools deploy --only hosting` tại thư mục gốc (nơi có `firebase.json`).
