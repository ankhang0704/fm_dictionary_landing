import type { Metadata } from "next";

export const SITE_URL = "https://fm-dictionary.pages.dev";
export const APP_VERSION = "1.1.4";
export const APP_STORE_URL = "https://apps.apple.com/vn/app/fm-dictionary/id6774868353?l=vi";
export const ANDROID_APK_URL =
  "https://drive.google.com/drive/folders/1yiT3UqwH2SL6eF1pf84VaErP_o6UP_g8";
export const SUPPORT_EMAIL = "ankhang.nguyen0704@gmail.com";

export const SHARE_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "FM Dictionary" };

/** Tab titles. Vietnamese is in the static HTML; the language switch applies the English one. */
const TITLES = {
  "/": {
    vi: "FM Dictionary: từ điển Anh Việt cho nghề quản lý tòa nhà",
    en: "FM Dictionary: an English and Vietnamese dictionary for facility management",
  },
  "/features": { vi: "Tính năng | FM Dictionary", en: "Features | FM Dictionary" },
  "/faq": { vi: "Hỏi đáp | FM Dictionary", en: "Questions and answers | FM Dictionary" },
  "/support": { vi: "Hỗ trợ | FM Dictionary", en: "Support | FM Dictionary" },
  "/contact": { vi: "Liên hệ | FM Dictionary", en: "Contact | FM Dictionary" },
  "/about": { vi: "Giới thiệu | FM Dictionary", en: "About | FM Dictionary" },
  "/privacy": { vi: "Quyền riêng tư | FM Dictionary", en: "Privacy | FM Dictionary" },
  "/terms": { vi: "Điều khoản | FM Dictionary", en: "Terms | FM Dictionary" },
};

export type PagePath = keyof typeof TITLES;

export const NOT_FOUND_TITLE = {
  vi: "Không tìm thấy trang | FM Dictionary",
  en: "Page not found | FM Dictionary",
};

export function pageTitle(pathname: string, lang: "vi" | "en"): string {
  const path = pathname.replace(/\/$/, "") || "/";
  return (path in TITLES ? TITLES[path as PagePath] : NOT_FOUND_TITLE)[lang];
}

/** Each route needs its own title and description, or it inherits the home page's. */
export function pageMetadata(path: PagePath, description: string): Metadata {
  const title = TITLES[path].vi;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "FM Dictionary",
      locale: "vi_VN",
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
  };
}
