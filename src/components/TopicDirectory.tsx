"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { sampleTerms, topics } from "@/lib/terms";

function TopicSamples({ topic }: { topic: number }) {
  return (
    <dl className="space-y-3">
      {sampleTerms
        .filter((term) => term.topic === topic)
        .map((term) => (
          <div key={term.word}>
            <dt lang="en" className="text-lg font-bold leading-snug">
              {term.word}
            </dt>
            <dd lang="vi" className="text-sky">
              {term.meaning}
            </dd>
          </div>
        ))}
    </dl>
  );
}

/** Phones list this many topics until the visitor asks for the rest. */
const SHORT_LIST = 10;

/** A lobby directory: every topic with its real term count. Picking one shows a few of its terms. */
export function TopicDirectory() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  const panelTopic = selected ?? 0;

  return (
    <div className="plate !bg-night p-6 sm:p-10 lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
      <div>
        <ul className="sm:columns-2 sm:gap-10">
          {topics.map((topic, i) => (
            <li
              key={topic.en}
              className={`break-inside-avoid border-b border-white/25 ${i >= SHORT_LIST && !showAll ? "max-sm:hidden" : ""}`}
            >
              <button
                type="button"
                aria-expanded={selected === i}
                aria-controls={`topic-${i} topic-panel`}
                onClick={() => setSelected(selected === i && window.innerWidth < 1024 ? null : i)}
                className={`flex min-h-12 w-full items-center gap-3 py-2 text-left font-semibold leading-snug hover:text-sky ${
                  selected === i ? "lg:-mx-3 lg:w-[calc(100%+1.5rem)] lg:rounded-plate lg:bg-sign lg:px-3" : ""
                }`}
              >
                <span className="min-w-0 flex-1 pt-0.5">{t(topic.vi, topic.en)}</span>
                <span className="pt-0.5 tabular-nums">{topic.count}</span>
                <ChevronDown
                  aria-hidden
                  className={`h-5 w-5 shrink-0 transition-transform lg:-rotate-90 ${
                    selected === i ? "rotate-180 lg:-rotate-90" : ""
                  }`}
                />
              </button>
              <div id={`topic-${i}`} hidden={selected !== i} className="pb-5 pt-2 lg:!hidden">
                <TopicSamples topic={i} />
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
          className="button button-outline mt-6 w-full sm:hidden"
        >
          {showAll ? t("Thu gọn danh sách", "Show fewer topics") : t(`Xem cả ${topics.length} chủ đề`, `Show all ${topics.length} topics`)}
        </button>
      </div>

      <div id="topic-panel" aria-live="polite" className="hidden self-start rounded-plate bg-sign p-6 lg:sticky lg:top-28 lg:block">
        <p className="text-2xl font-extrabold leading-tight">{t(topics[panelTopic].vi, topics[panelTopic].en)}</p>
        <p className="mb-5 mt-1 text-sky">
          {t(`${topics[panelTopic].count} thuật ngữ trong app, ví dụ:`, `${topics[panelTopic].count} terms in the app, such as:`)}
        </p>
        <TopicSamples topic={panelTopic} />
      </div>
    </div>
  );
}
