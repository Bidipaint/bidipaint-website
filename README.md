# Website BiDiPaint

Website song ngữ Việt – Anh của Công ty TNHH Sơn EXO Việt Nam. Website dựng bằng [Astro](https://astro.build) chạy trên Node.js. Khi build, Astro xuất ra HTML tĩnh, chạy được trên mọi gói Web/Cloud Hosting của Hostinger.

## Cấu trúc trang

| Trang | Tiếng Việt | Tiếng Anh |
| --- | --- | --- |
| Trang chủ | `/` | `/en/` |
| Sơn gỗ | `/son-go/` | `/en/wood-coatings/` |
| Sơn công nghiệp và dân dụng | `/son-cong-nghiep/` | `/en/industrial-coatings/` |
| Sơn tàu biển | `/son-tau-bien/` | `/en/marine-coatings/` |
| Màu chuẩn trên vân gỗ | `/mau-chuan/` | `/en/wood-colours/` |
| Năng lực | `/nang-luc/` | `/en/capabilities/` |
| Dự án | `/du-an/` | `/en/projects/` |
| Dự án thực tế màu Walnut | `/du-an/art-09/` | `/en/projects/art-09/` |

Thư mục chính:

- `src/views/`: nội dung từng trang. Mỗi file chứa cả chữ tiếng Việt (`vi`) và tiếng Anh (`en`). Muốn sửa chữ thì sửa ở đây.
- `src/i18n/site.ts`: đường dẫn, menu, thông tin liên hệ (điện thoại, Zalo, email, địa chỉ).
- `src/styles/global.css`: màu, chữ, khoảng cách lấy từ BiDiPaint Design System.
- `src/assets/img/`: ảnh thật tại nhà máy. `src/assets/ai/`: ảnh AI (ảnh nền, banner, ảnh phòng thí nghiệm và 4 ảnh mục Nhà máy ở trang Năng lực). Mọi ảnh AI phải có chữ mô tả bắt đầu bằng "Ảnh minh họa" (tiếng Anh: "Illustration"). Ảnh thật gốc vẫn giữ trong `src/assets/img/`. Khi build, ảnh tự nén sang WebP.
- `public/go-moc/`: 4 ảnh gỗ mộc của bảng màu chuẩn. Thay ảnh cùng tên thì màu tự hiệu chỉnh theo ảnh mới.
- Video dự án màu Walnut (`art-09.mp4`, 23,8 MB) không dùng trên trang, nên đã chuyển vào `anh-goc/video/` (không đưa lên GitHub). Muốn dùng lại thì chép vào `public/video/`.

## Chạy trên máy

Cần Node.js 20 trở lên.

```powershell
npm install
```

```powershell
npm run dev
```

Mở http://localhost:4321 để xem. Sửa file trong `src/` thì trang tự cập nhật.

```powershell
npm run build
```

Lệnh này xuất website hoàn chỉnh vào thư mục `dist/`.

Trước khi build bản thật, đặt tên miền thật vào biến `SITE_URL` (dùng cho thẻ canonical, sitemap, ảnh chia sẻ). Tên miền cũng cần sửa trong `public/robots.txt`.

```powershell
$env:SITE_URL = "https://ten-mien-cua-ban.vn"; npm run build
```

## Đưa lên GitHub

1. Đăng nhập github.com, chọn **New repository**, đặt tên `bidipaint-website`, chọn **Private**, không tick thêm README.
2. Trong thư mục này chạy lần lượt (thay `TEN-TAI-KHOAN` bằng tài khoản GitHub):

```powershell
git remote add origin https://github.com/TEN-TAI-KHOAN/bidipaint-website.git
```

```powershell
git push -u origin main
```

Lần đầu push, Git sẽ mở cửa sổ để bạn đăng nhập GitHub.

## Triển khai lên Hostinger

### Cách 1: tải thủ công (đơn giản nhất)

1. Chạy `npm run build`.
2. Nén **nội dung bên trong** thư mục `dist/` thành file zip (không nén cả thư mục `dist`).
3. Vào hPanel → **Websites** → **File Manager**, mở `public_html`, tải file zip lên rồi chọn **Extract**.
4. Mở tên miền để kiểm tra. File `.htaccess` đi kèm đã cấu hình trang 404, chuyển sang HTTPS, nén và cache.

### Cách 2: tự động mỗi lần push (GitHub Actions + FTP)

Workflow `.github/workflows/deploy.yml` đã có sẵn. Workflow tự build mỗi lần bạn push lên nhánh `main`. Nếu đã có thông tin FTP, workflow tải thư mục `dist/` lên `public_html`.

1. Trong hPanel → **Files** → **FTP Accounts**, lấy FTP host, username và đặt mật khẩu.
2. Trên GitHub, mở repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Tạo 3 secret: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
3. Ở tab **Variables**, tạo biến `SITE_URL` với giá trị là tên miền thật.
4. Push một thay đổi bất kỳ, hoặc vào tab **Actions** chọn **Run workflow**.

Mật khẩu FTP chỉ nằm trong GitHub Secrets. Không ghi mật khẩu vào file trong repo.

## Sửa các mục chưa ưng ý

Chạy `npm run dev` trước khi sửa. Mỗi lần bạn lưu file, trang ở http://localhost:4321 tự cập nhật.

| Muốn sửa | Mở file | Sửa ở đâu |
| --- | --- | --- |
| Chữ trên một trang (tiêu đề, đoạn văn, nút) | `src/views/<Trang>.astro` | Khối `vi: { … }` cho tiếng Việt và `en: { … }` cho tiếng Anh, ở đầu file. Sửa cả hai bản. |
| Tên file của từng trang | `src/views/` | Home = trang chủ, Wood = Sơn gỗ, Industrial = Công nghiệp, Marine = Tàu biển, Colors = Màu chuẩn, Capabilities = Năng lực, Projects = Dự án, Art09 = Dự án thực tế màu Walnut |
| Điện thoại, hotline, Zalo, email | `src/i18n/site.ts` | Khối `CONTACT`, từ dòng 19 |
| Địa chỉ, tên công ty | `src/i18n/site.ts` | `factoryAddr`, `officeAddr`, `company` (bản Việt từ dòng 30, bản Anh từ dòng 63) |
| Tên mục trên menu | `src/i18n/site.ts` | Khối `nav` trong `UI.vi` và `UI.en` |
| Màu vàng, màu navy | `src/styles/global.css` | `--accent` (dòng 13) và `--deep` (dòng 15). Màu nâu của các trang gỗ là `--deep` ở dòng 31. |
| Cỡ chữ tiêu đề lớn | `src/styles/global.css` | Dòng 88: `clamp(34px, 5vw, 56px)`, tức nhỏ nhất 34 px và lớn nhất 56 px |
| Góc cắt chéo của hero | `src/styles/global.css` | Dòng 214 (trang chủ) và dòng 236 (trang con). Xóa dòng `clip-path` thì hero thành khung vuông. |
| Số liệu 2016 / 200+ / 100+ / 1000+ | `src/components/StatBand.astro` | Danh sách số và nhãn, kèm dòng ghi nguồn |
| Đổi một ảnh | `src/assets/img/` | Chép ảnh mới đè lên **cùng tên file**. Muốn dùng ảnh tên khác thì sửa đường dẫn `img/…jpg` trong file trang. |
| Chữ mô tả ảnh (alt) | `src/views/<Trang>.astro` | Chuỗi đứng ngay sau đường dẫn ảnh |
| Màu trong bảng Màu chuẩn | `src/views/Colors.astro` | Danh sách `COLORS`: `final` là mã màu đo từ tấm mẫu thật |

Sau khi sửa:

1. Chạy `npm run build`. Nếu lệnh báo lỗi, đọc dòng có tên file và số dòng, thường là thiếu dấu `'` hoặc dấu `,`.
2. Lưu lại thay đổi vào git:

```powershell
git add -A
```

```powershell
git commit -m "Sửa chữ trang chủ"
```

3. Đưa lên Hostinger theo một trong hai cách ở mục trên.

Mẹo: trong chữ tiếng Việt, nếu cần dấu nháy đơn thì gõ `’` (nháy cong) thay cho `'`, để không làm hỏng chuỗi.

## Việc cần chốt trước khi đưa lên

- Tên miền chính thức: `https://exopaint.com.vn` (đặt trong `astro.config.mjs`, `public/robots.txt` và `.github/workflows/deploy.yml`). Đổi tên miền thì sửa cả ba nơi.
- Tên pháp nhân tiếng Anh: trang đang dùng tạm "EXO Paint Vietnam Co., Ltd.", sửa trong `src/i18n/site.ts`.
- Zalo: nút Zalo trỏ tới `zalo.me/0941479879` (số hotline). Đổi trong `src/i18n/site.ts` nếu dùng số hoặc Zalo OA khác.
- Bản dịch tiếng Anh: cần người duyệt trước khi đưa lên.
- Tên khách hàng (TTF, TTTL, Harbour, Article, Wendelbo, RH) chưa có văn bản đồng ý, nên trang chưa nêu tên. Khi có văn bản, thêm vào trang chủ và trang Dự án.
