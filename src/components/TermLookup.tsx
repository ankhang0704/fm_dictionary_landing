"use client";

import { useId, useState } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TOTAL_TERMS, sampleTerms, searchTerms, topics, type Term } from "@/lib/terms";

const suggestions = [
  { text: "thang máy", lang: "vi" },
  { text: "fire pump", lang: "en" },
  { text: "rò rỉ", lang: "vi" },
  { text: "work order", lang: "en" },
];
const firstTerm = sampleTerms.find((term) => term.word === "Chiller") ?? sampleTerms[0];

export function TermLookup() {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<Term | null>(null);
  const inputId = useId();

  const results = searchTerms(query);
  const searching = query.trim() !== "";
  const shown = picked ?? results[0] ?? (searching ? null : firstTerm);
  const total = TOTAL_TERMS.toLocaleString(lang === "vi" ? "vi-VN" : "en-US");

  const search = (text: string) => {
    setQuery(text);
    setPicked(null);
  };

  return (
    <div>
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor={inputId} className="mb-2 block font-bold">
          {t("Tra thử một từ, tiếng Anh hoặc tiếng Việt", "Try a word, in English or Vietnamese")}
        </label>
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-sign"
          />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => search(event.target.value)}
            placeholder="Chiller"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className="h-16 w-full rounded-plate bg-white pl-14 pr-4 pt-0.5 text-xl font-semibold text-ink placeholder:text-quiet"
          />
        </div>
      </form>

      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        {suggestions.map(({ text, lang: textLang }) => (
          <button
            key={text}
            type="button"
            lang={textLang}
            onClick={() => search(text)}
            className="min-h-9 font-semibold underline decoration-2 underline-offset-4 hover:text-sky"
          >
            {text}
          </button>
        ))}
      </p>

      <div className="on-white mt-4 min-h-[13rem] rounded-plate bg-white p-5 text-ink sm:p-6" aria-live="polite">
        {shown ? (
          <>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p lang="en" className="text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-[2.125rem]">
                {shown.word}
              </p>
              <p className="font-ipa text-quiet">{shown.ipa}</p>
            </div>
            <p lang="vi" className="mt-1 text-xl font-bold text-sign">
              {shown.meaning}
            </p>
            <p lang="vi" className="mt-2">
              {shown.note}
            </p>
            <p className="mt-2 text-[0.9375rem] text-quiet">
              {t("Chủ đề", "Topic")}: {t(topics[shown.topic].vi, topics[shown.topic].en)}
            </p>
            {results.length > 1 && (
              <ul className="mt-4 flex flex-wrap gap-2 border-t-2 border-tint pt-4">
                {results.map((term) => (
                  <li key={term.word}>
                    <button
                      type="button"
                      lang="en"
                      aria-pressed={term === shown}
                      onClick={() => setPicked(term)}
                      className="min-h-10 rounded-plate bg-tint px-3.5 pt-0.5 font-semibold text-sign hover:bg-line aria-pressed:bg-sign aria-pressed:text-white"
                    >
                      {term.word}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <p className="text-xl font-bold">
              {t(`Bản tra thử chưa có “${query.trim()}”.`, `“${query.trim()}” is not in this sample.`)}
            </p>
            <p className="mt-2">
              {t(
                `Trang này chỉ có ${sampleTerms.length} từ mẫu. App có đủ ${total} thuật ngữ.`,
                `This page holds ${sampleTerms.length} sample words. The app has all ${total} terms.`,
              )}
            </p>
          </>
        )}
      </div>
      <p className="mt-3 text-[0.9375rem] text-sky">
        {t(
          `${sampleTerms.length} từ mẫu, trích từ ${total} thuật ngữ trong app.`,
          `${sampleTerms.length} sample words from the ${total} terms in the app.`,
        )}
      </p>
    </div>
  );
}
