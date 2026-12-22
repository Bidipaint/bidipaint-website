// Tạo ảnh chia sẻ mạng xã hội 1200×630 từ ảnh nền trang chủ (chạy: node scripts-og.mjs)
import sharp from 'sharp';
await sharp('src/assets/ai/go-noi-ngoai-that.png').resize(1200, 630, { fit: 'cover', position: 'right' }).jpeg({ quality: 82 }).toFile('public/og-image.jpg');
console.log('public/og-image.jpg');
