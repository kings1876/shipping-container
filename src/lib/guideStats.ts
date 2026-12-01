import type { GuidePageData } from '../types/seo';

const stripMarkup = (text: string) => text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '');

/** Words in everything a reader sees in a guide: summary, takeaways, sections, captions and FAQs. */
export function guideWordCount(g: GuidePageData): number {
  const parts = [
    g.summary,
    ...g.keyTakeaways,
    ...g.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bulletPoints ?? []),
      ...(s.image?.caption ? [s.image.caption] : []),
      ...(s.table ? [s.table.caption, ...s.table.headers, ...s.table.rows.flat()] : []),
    ]),
    ...g.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  return stripMarkup(parts.join(' ')).split(/\s+/).filter(Boolean).length;
}

export function guideReadMinutes(g: GuidePageData): number {
  return Math.max(2, Math.round(guideWordCount(g) / 220));
}
