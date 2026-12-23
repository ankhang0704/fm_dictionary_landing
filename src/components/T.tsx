"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";

/** Shows the Vietnamese or English copy. Lets server pages stay server pages. */
export function T({ vi, en }: { vi: ReactNode; en: ReactNode }) {
  return <>{useLanguage().lang === "vi" ? vi : en}</>;
}
