# nguyentrunghieu.site

Trang web giới thiệu cá nhân của **Nguyễn Trung Hiếu**, thiết kế theo phong cách tối giản biên tập (Editorial), hỗ trợ song ngữ **Tiếng Việt / Tiếng Anh**, chế độ **Sáng / Tối**, và cấu hình sẵn cho tên miền riêng `nguyentrunghieu.site`.

## Tùy chỉnh nhanh thông tin cá nhân

Toàn bộ nội dung hiển thị trên trang (tên, email, mạng xã hội, giới thiệu, kỹ năng, dự án, hành trình) đều nằm tập trung trong một file duy nhất:

- Mở [`data.js`](./data.js) và chỉnh sửa thông tin của bạn (cả mục `vi` và `en`).
- Nếu muốn thay ảnh góc làm việc hoặc ảnh dự án, chỉ cần thay các file ảnh tương ứng trong thư mục `assets/`.

## Gắn tên miền `nguyentrunghieu.site` vào GitHub Pages

### Bước 1: Bật GitHub Pages trên repo này
1. Vào **Settings → Pages** của repository trên GitHub.
2. Tại mục **Build and deployment → Source**, chọn **GitHub Actions** (workflow `.github/workflows/pages.yml` đã được cấu hình sẵn) hoặc **Deploy from a branch** (`main` / `root`).
3. Tại mục **Custom domain**, nhập `nguyentrunghieu.site` rồi nhấn **Save** (file `CNAME` đã có sẵn trong repo).

### Bước 2: Trỏ DNS tại nhà cung cấp tên miền
Thêm các bản ghi DNS sau cho tên miền `nguyentrunghieu.site`:

| Loại (Type) | Tên (Host / Name) | Giá trị (Value / Points to) |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `hieu35206.github.io` |

Sau khi DNS cập nhật (thường từ 5–30 phút), quay lại **Settings → Pages** và bật **Enforce HTTPS** để tự động cấp chứng chỉ SSL miễn phí.
