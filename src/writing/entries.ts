import { getCases } from "../data/portfolio";
import type { Lang } from "../i18n/translations";
import { caseLink } from "../lib/url";
import { postLink } from "../lib/writingUrl";
import { formatMonthYear } from "./date";
import { getPosts } from "./posts";
import type { Category, CoverLive } from "./types";

/** One card on the Cases page and in the home Cases block: a post or a home-page case study. */
export interface CaseEntry {
  key: string;
  href: string;
  title: string;
  dek: string;
  category: Category;
  /** shown before the category: a post date or the case years */
  when: string;
  /** newest first; a post's YYYY-MM-DD or a case's last year */
  sortKey: string;
  /** path under public/ */
  image?: string;
  /** looping card video; `image` is its poster */
  video?: string;
  live?: { variant: CoverLive; fallback: string; mark?: string };
}

/** Cases page category of each home-page case study. */
export const CASE_CATEGORY: Record<string, Category> = {
  "jetbrains-air": "ai-tools",
  caldera: "ai-tools",
  "bank-of-cyprus": "product-building",
  openprovider: "product-building",
  "clearscale-msp": "design-engineering",
  seligoai: "design-engineering",
};

const YEARS = /^\d{4}(?:\s*[-–]\s*\d{4})?$/;

/** First on the Cases page (and so first among the home cards). Keep it apart from HOME_PINNED. */
export const TOP_PINNED = ["case:jetbrains-air", "case:bank-of-cyprus"];

export function getEntries(lang: Lang = "en"): CaseEntry[] {
  const posts: CaseEntry[] = getPosts().map((p) => ({
    key: `post:${p.slug}`,
    href: postLink(p.slug),
    title: p.title,
    dek: p.dek,
    category: p.category,
    when: formatMonthYear(p.date),
    sortKey: p.date,
    image: p.thumb ?? p.cover,
    video: p.thumbVideo,
    live:
      p.coverLive && p.cover && !p.thumb
        ? { variant: p.coverLive, fallback: p.cover, mark: p.coverMark }
        : undefined,
  }));

  const cases: CaseEntry[] = getCases().map((c) => {
    const years = c.meta.map(([, value]) => value).find((v) => YEARS.test(v)) ?? "";
    return {
      key: `case:${c.id}`,
      href: caseLink(c.id, lang),
      title: c.title,
      dek: c.description[0],
      category: CASE_CATEGORY[c.id] ?? "product-building",
      when: years.replace(/\s*[-–]\s*/, "–"),
      // "2026" sorts before "2026-11-03": a dated post of the same year comes first.
      sortKey: years.slice(-4),
      image: c.preview?.src,
      video: c.previewVideo,
    };
  });

  // Stable sort keeps the source order for equal keys.
  const sorted = [...posts, ...cases].sort((a, b) => (a.sortKey < b.sortKey ? 1 : a.sortKey > b.sortKey ? -1 : 0));
  // Cases page: these go first, whatever their dates.
  const top = TOP_PINNED.map((k) => sorted.find((e) => e.key === k)).filter((e): e is CaseEntry => !!e);
  return [...top, ...sorted.filter((e) => !top.includes(e))];
}

/** Always on the home page, in the last slots and in this order, whatever their dates. */
export const HOME_PINNED = ["case:caldera", "case:clearscale-msp"];

/** The home page cards: the newest entries, ending with the pinned ones. */
export function homeEntries(entries: CaseEntry[], limit: number): CaseEntry[] {
  const pinned = HOME_PINNED.map((k) => entries.find((e) => e.key === k)).filter((e): e is CaseEntry => !!e);
  if (pinned.length === 0) return entries.slice(0, limit);
  return [...entries.filter((e) => !pinned.includes(e)).slice(0, limit - pinned.length), ...pinned];
}
