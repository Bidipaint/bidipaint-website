// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Đổi SITE_URL thành tên miền thật trước khi build (ví dụ https://bidipaint.vn).
const SITE_URL = process.env.SITE_URL || 'https://bidipaint.vn';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'vi', locales: { vi: 'vi-VN', en: 'en-US' } },
    }),
  ],
  image: { responsiveStyles: false },
  // Tải trước trang khi rê chuột hoặc chạm vào liên kết, để chuyển trang nhanh hơn
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
