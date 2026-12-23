"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/context/LanguageContext";
import { APP_VERSION, SUPPORT_EMAIL } from "@/lib/site";

const links = [
  { href: "/features", vi: "Tính năng", en: "Features" },
  { href: "/faq", vi: "Hỏi đáp", en: "FAQ" },
  { href: "/support", vi: "Hỗ trợ", en: "Support" },
  { href: "/contact", vi: "Liên hệ", en: "Contact" },
  { href: "/about", vi: "Giới thiệu", en: "About" },
  { href: "/privacy", vi: "Quyền riêng tư", en: "Privacy" },
  { href: "/terms", vi: "Điều khoản", en: "Terms" },
];

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="on-blue bg-night text-white">
      <div className="page flex flex-col gap-8 py-12 md:flex-row md:justify-between">
        <div>
          <Logo onBlue />
          <p className="mt-3 text-sky">
            {t(`Phiên bản ${APP_VERSION}`, `Version ${APP_VERSION}`)}
          </p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-3 inline-block break-all py-1 font-semibold underline underline-offset-4">
            {SUPPORT_EMAIL}
          </a>
        </div>
        <nav aria-label={t("Chân trang", "Footer")}>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:grid-cols-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-1.5 font-semibold hover:text-sky">
                  {t(link.vi, link.en)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
