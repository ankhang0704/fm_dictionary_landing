import data from "@/data/terms.json";

export interface Term {
  word: string;
  ipa: string;
  meaning: string;
  note: string;
  topic: number;
}

export interface Topic {
  en: string;
  vi: string;
  count: number;
}

export const TOTAL_TERMS: number = data.totalTerms;
export const topics: Topic[] = data.topics;
export const sampleTerms: Term[] = data.terms;

/** Lowercase and strip Vietnamese accents, so "thang may" finds "Thang máy". */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

const index = sampleTerms.map((term) => ({
  term,
  word: normalize(term.word),
  meaning: normalize(term.meaning),
}));

function rank(query: string, text: string): number {
  if (text === query) return 0;
  if (text.startsWith(query)) return 1;
  if (text.includes(` ${query}`)) return 2;
  return text.includes(query) ? 3 : Infinity;
}

export function searchTerms(rawQuery: string, limit = 5): Term[] {
  const query = normalize(rawQuery);
  if (!query) return [];
  return index
    .map(({ term, word, meaning }) => ({
      term,
      score: Math.min(rank(query, word), rank(query, meaning)),
    }))
    .filter(({ score }) => score !== Infinity)
    .sort((a, b) => a.score - b.score || a.term.word.length - b.term.word.length)
    .slice(0, limit)
    .map(({ term }) => term);
}
