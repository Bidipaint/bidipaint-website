// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Tên miền chính thức. Có thể ghi đè bằng biến môi trường SITE_URL khi build.
const SITE_URL = process.env.SITE_URL || 'https://exopaint.com.vn';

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
