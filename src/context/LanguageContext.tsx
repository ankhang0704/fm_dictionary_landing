"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { pageTitle } from "@/lib/site";

export type Language = "vi" | "en";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (viText: string, enText: string) => string;
}

const STORAGE_KEY = "fm_lang";
const CHANGE_EVENT = "fm_lang_change";

const LanguageContext = createContext<LanguageContextType>({
  lang: "vi",
  toggleLang: () => {},
  t: (viText) => viText,
});

/** Used when the browser blocks storage, so the switch still works for this visit. */
let fallback: Language = "vi";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "vi";
  } catch {
    return fallback;
  }
}

const getServerSnapshot = (): Language => "vi";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = lang;
    const title = pageTitle(pathname, lang);
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    // Next.js can insert the page's Vietnamese <title> after this effect has run.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang, pathname]);

  const toggleLang = useCallback(() => {
    const next = lang === "vi" ? "en" : "vi";
    fallback = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is blocked: `fallback` holds the choice.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, [lang]);

  const t = useCallback((viText: string, enText: string) => (lang === "vi" ? viText : enText), [lang]);

  return <LanguageContext.Provider value={{ lang, toggleLang, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
