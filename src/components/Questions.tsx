import { ChevronDown } from "lucide-react";
import { T } from "@/components/T";

export interface Question {
  q: { vi: string; en: string };
  a: { vi: string; en: string };
}

export function Questions({ items }: { items: Question[] }) {
  return (
    <div className="border-t-2 border-line">
      {items.map((item) => (
        <details key={item.q.en} className="group border-b-2 border-line">
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 py-4 text-lg font-bold leading-snug hover:text-sign [&::-webkit-details-marker]:hidden">
            <span className="flex-1">
              <T {...item.q} />
            </span>
            <ChevronDown aria-hidden className="h-6 w-6 shrink-0 text-sign transition-transform group-open:rotate-180" />
          </summary>
          <p className="max-w-prose pb-6 pr-10">
            <T {...item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}

/** A heading on the left, its questions on the right. */
export function QuestionGroup({ title, items }: { title: { vi: string; en: string }; items: Question[] }) {
  return (
    <section className="page grid gap-6 py-8 sm:py-12 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
      <h2 className="text-[1.75rem] font-black leading-tight tracking-tight">
        <T {...title} />
      </h2>
      <Questions items={items} />
    </section>
  );
}
