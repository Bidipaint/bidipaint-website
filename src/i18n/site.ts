export type Lang = 'vi' | 'en';

/** Mỗi trang có một khóa; hai ngôn ngữ dùng đường dẫn riêng. */
export const ROUTES = {
  home: { vi: '/', en: '/en/' },
  wood: { vi: '/son-go/', en: '/en/wood-coatings/' },
  industrial: { vi: '/son-cong-nghiep/', en: '/en/industrial-coatings/' },
  marine: { vi: '/son-tau-bien/', en: '/en/marine-coatings/' },
  colors: { vi: '/mau-chuan/', en: '/en/wood-colours/' },
  capabilities: { vi: '/nang-luc/', en: '/en/capabilities/' },
  projects: { vi: '/du-an/', en: '/en/projects/' },
  art09: { vi: '/du-an/art-09/', en: '/en/projects/art-09/' },
} as const;

export type RouteKey = keyof typeof ROUTES;
export const href = (key: RouteKey, lang: Lang) => ROUTES[key][lang];

export const CONTACT = {
  phone: '0256.3548222',
  phoneHref: 'tel:02563548222',
  hotline: '0941.479.879',
  hotlineHref: 'tel:0941479879',
  zalo: 'https://zalo.me/0941479879',
  email: 'CSKH.marketing@exopaint.com.vn',
};

export const UI = {
  vi: {
    skip: 'Đến nội dung chính',
    company: 'Công ty TNHH Sơn EXO Việt Nam',
    nav: {
      wood: 'Sơn gỗ',
      industrial: 'Công nghiệp',
      marine: 'Tàu biển',
      colors: 'Màu chuẩn',
      capabilities: 'Năng lực',
      projects: 'Dự án',
    },
    navLabel: 'Menu chính',
    menu: 'Menu',
    close: 'Đóng',
    home: 'Trang chủ',
    langSwitch: 'English',
    langSwitchLabel: 'Xem bản tiếng Anh',
    logoAlt: 'BiDiPaint, về trang chủ',
    factory: 'Nhà máy',
    factoryAddr: 'Lô B37, KCN Phú Tài, phường Quy Nhơn Bắc, tỉnh Gia Lai',
    office: 'Văn phòng TP.HCM',
    officeAddr: 'Officetel L2-11, tầng 11, Block Lucky (Richmond City), 207C Nguyễn Xí, phường Bình Thạnh',
    phoneLbl: 'Điện thoại',
    hotlineLbl: 'Hotline kỹ thuật',
    emailLbl: 'Email',
    footNote: 'BiDiPaint là thương hiệu sơn của Công ty TNHH Sơn EXO Việt Nam.',
    footNav: 'Liên kết cuối trang',
    call: 'Gọi',
    zalo: 'Zalo',
    callTech: 'Gọi kỹ thuật',
    chatZalo: 'Nhắn Zalo',
    breadcrumb: 'Đường dẫn',
  },
  en: {
    skip: 'Skip to main content',
    company: 'EXO Paint Vietnam Co., Ltd.',
    nav: {
      wood: 'Wood coatings',
      industrial: 'Industrial',
      marine: 'Marine',
      colors: 'Colour standards',
      capabilities: 'Capabilities',
      projects: 'Projects',
    },
    navLabel: 'Main menu',
    menu: 'Menu',
    close: 'Close',
    home: 'Home',
    langSwitch: 'Tiếng Việt',
    langSwitchLabel: 'Xem bản tiếng Việt',
    logoAlt: 'BiDiPaint, back to home',
    factory: 'Factory',
    factoryAddr: 'Lot B37, Phu Tai Industrial Park, Quy Nhon Bac Ward, Gia Lai Province, Vietnam',
    office: 'Ho Chi Minh City office',
    officeAddr: 'Officetel L2-11, 11th floor, Lucky Block (Richmond City), 207C Nguyen Xi, Binh Thanh Ward',
    phoneLbl: 'Phone',
    hotlineLbl: 'Technical hotline',
    emailLbl: 'Email',
    footNote: 'BiDiPaint is the coatings brand of EXO Paint Vietnam Co., Ltd.',
    footNav: 'Footer links',
    call: 'Call',
    zalo: 'Zalo',
    callTech: 'Call our engineers',
    chatZalo: 'Message on Zalo',
    breadcrumb: 'Breadcrumb',
  },
} as const;

export const NAV_KEYS = ['wood', 'industrial', 'marine', 'colors', 'capabilities', 'projects'] as const;
