"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/context/LanguageContext";

const links = [
  { href: "/features", vi: "Tính năng", en: "Features" },
  { href: "/faq", vi: "Hỏi đáp", en: "FAQ" },
  { href: "/support", vi: "Hỗ trợ", en: "Support" },
  { href: "/about", vi: "Giới thiệu", en: "About" },
];

export function Header() {
  const { t, lang, toggleLang } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onLeave = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const close = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", close);
    window.addEventListener("pointerdown", onLeave);
    window.addEventListener("focusin", onLeave);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", close);
      window.removeEventListener("pointerdown", onLeave);
      window.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  const isCurrent = (href: string) => pathname.replace(/\/$/, "") === href;

  return (
    <header ref={header} className="sticky top-0 z-40 bg-white">
      <a
        href="#main"
        className="absolute left-4 top-3 z-50 -translate-y-24 rounded-plate bg-night px-4 py-3 font-bold text-white focus:translate-y-0"
      >
        {t("Đến nội dung chính", "Skip to content")}
      </a>
      <div className="page flex h-[4.5rem] items-center gap-2 sm:gap-6">
        <Link href="/" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label={t("Chính", "Main")} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="border-b-[3px] border-transparent py-2 font-semibold hover:border-line aria-[current=page]:border-sign aria-[current=page]:text-sign"
                >
                  {t(link.vi, link.en)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={toggleLang}
          lang={lang === "vi" ? "en" : "vi"}
          className="ml-auto min-h-11 whitespace-nowrap rounded-plate px-3 pt-0.5 font-semibold text-sign hover:bg-tint lg:ml-0"
        >
          {lang === "vi" ? "English" : "Tiếng Việt"}
        </button>

        <Link href="/#download" className="button button-sign hidden !min-h-11 whitespace-nowrap !px-5 sm:inline-flex">
          {t("Tải app", "Get the app")}
        </Link>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("Đóng menu", "Close menu") : t("Mở menu", "Open menu")}
          className="-mr-2 grid h-11 w-11 place-items-center rounded-plate hover:bg-tint lg:hidden"
        >
          {open ? <X aria-hidden size={26} /> : <Menu aria-hidden size={26} />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t("Chính", "Main")}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t-2 border-line bg-white pb-5 shadow-[0_24px_40px_-16px_rgb(7_33_92/0.35)] lg:hidden"
      >
        <ul className="page">
          {[...links, { href: "/#download", vi: "Tải app", en: "Get the app" }].map((link) => (
            <li key={link.href} className="border-b border-line last:border-0">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className="block py-3.5 text-lg font-bold aria-[current=page]:text-sign"
              >
                {t(link.vi, link.en)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
