"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

interface ShotProps {
  name: string;
  vi: string;
  en: string;
  priority?: boolean;
  className?: string;
}

/** A real capture of the app. */
export function Shot({ name, vi, en, priority, className = "" }: ShotProps) {
  const { t } = useLanguage();
  return (
    <Image
      src={`/images/screenshots/${name}.webp`}
      alt={t(vi, en)}
      width={900}
      height={1950}
      priority={priority}
      sizes="(max-width: 768px) 75vw, 320px"
      className={`shot ${className}`}
    />
  );
}
