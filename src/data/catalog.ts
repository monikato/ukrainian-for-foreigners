// One list of every lesson on the site. Section pages (Vocabulary, later Grammar, Reading…) and
// level pages (/a0/, /a1/ …) are both built from it, so a lesson added to its section's data file
// shows up on its level page automatically. Strings with "|" are EN|ES|ZH.
import type { Lang } from '../i18n';
import { VOCAB } from './vocab';
import { READING } from './reading';
import { LESSON_TEXT } from './a0-alphabet';
import { SPRITES } from '../lib/vocab-art';

/** Card pictures that point to a shared sprite (<use href="#id"/>) get the sprite inlined,
 *  so they draw on pages that do not carry the sprite sheet (level and section pages). */
const standalone = (svg?: string) => svg?.replace(/<use href="#([^"]+)"\s*\/>/g, (m, id) => {
  const sym = SPRITES.match(new RegExp(`<symbol id="${id}"[^>]*>([\\s\\S]*?)</symbol>`));
  return sym ? sym[1] : m;
});

export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'] as const;
export type Level = (typeof LEVELS)[number];

export type Section = 'alphabet' | 'grammar' | 'vocabulary' | 'listening' | 'reading' | 'speaking' | 'writing';
/** Order of sections on a level page. */
export const SECTIONS: Section[] = ['alphabet', 'grammar', 'vocabulary', 'listening', 'reading', 'speaking', 'writing'];
export const SECTION_LABEL: Record<Section, string> = {
  alphabet: 'Alphabet and sounds|Alfabeto y sonidos|字母与发音',
  grammar: 'Grammar|Gramática|语法',
  vocabulary: 'Vocabulary|Vocabulario|词汇',
  listening: 'Listening|Comprensión auditiva|听力',
  reading: 'Reading|Lectura|阅读',
  speaking: 'Speaking|Expresión oral|口语',
  writing: 'Writing|Expresión escrita|写作',
};
/** CSS colour pair of each section (see global.css); the alphabet uses the brand colour. */
export const SECTION_COLOR: Record<Section, [string, string]> = {
  alphabet: ['var(--brand)', 'var(--brand-tint)'],
  grammar: ['var(--c-grammar)', 'var(--t-grammar)'],
  vocabulary: ['var(--c-vocabulary)', 'var(--t-vocabulary)'],
  listening: ['var(--c-listening)', 'var(--t-listening)'],
  reading: ['var(--c-reading)', 'var(--t-reading)'],
  speaking: ['var(--c-speaking)', 'var(--t-speaking)'],
  writing: ['var(--c-writing)', 'var(--t-writing)'],
};
/** Link to the section's own page, where one exists. */
export const SECTION_HREF: Partial<Record<Section, (lang: Lang) => string>> = {
  vocabulary: (lang) => `/${lang}/vocabulary/`,
  reading: (lang) => `/${lang}/reading/`,
};

export const LEVEL_NAME: Record<Level, string> = {
  A0: 'Absolute start|Desde cero|零基础',
  A1: 'Beginner|Principiante|入门',
  A2: 'Elementary|Elemental|初级',
  B1: 'Intermediate|Intermedio|中级',
  B2: 'Upper-intermediate|Intermedio alto|中高级',
  C1: 'Advanced|Avanzado|高级',
};

export interface Entry {
  id: string;
  section: Section;
  level: Level;
  href: (lang: Lang) => string;
  /** Ukrainian title (with stress marks up to A2). */
  title: string;
  /** Short description, EN|ES|ZH. */
  sub: string;
  /** Picture for the card: inline SVG, or a short Ukrainian text drawn in big letters. */
  pic?: string;
  picText?: string;
  /** Cover photo for the card (reading texts). */
  img?: string;
  imgAlt?: string;
}

const alphabet: Entry = {
  id: 'a0-alphabet', section: 'alphabet', level: 'A0',
  href: (lang) => `/${lang}/a0/alphabet/`,
  title: LESSON_TEXT.title,
  sub: [LESSON_TEXT.en.sub, LESSON_TEXT.es.sub, LESSON_TEXT.zh.sub].join('|'),
  picText: 'Аа Бб Вв',
};

const vocabulary: Entry[] = VOCAB.map((l) => ({
  id: `vocab-${l.level.toLowerCase()}-${l.slug}`, section: 'vocabulary', level: l.level,
  href: (lang: Lang) => `/${lang}/vocabulary/${l.level.toLowerCase()}/${l.slug}/`,
  title: l.title, sub: l.sub, pic: standalone(l.cards[0]?.pic),
}));

const reading: Entry[] = READING.map((r) => ({
  id: `reading-${r.level.toLowerCase()}-${r.slug}`, section: 'reading', level: r.level,
  href: (lang: Lang) => `/${lang}/reading/${r.level.toLowerCase()}/${r.slug}/`,
  title: r.title, sub: r.sub, img: r.cover, imgAlt: r.coverAlt,
}));

// New sections go here, e.g. ...GRAMMAR.map(...)
export const CATALOG: Entry[] = [alphabet, ...vocabulary, ...reading];

export const lessonsAt = (level: Level) => CATALOG.filter((e) => e.level === level);
export const levelsWithLessons = LEVELS.filter((lv) => lessonsAt(lv).length > 0);
export const levelHref = (lang: Lang, level: Level) => `/${lang}/${level.toLowerCase()}/`;
/** Lessons of one level, grouped by section in SECTIONS order (empty sections left out). */
export const groupedAt = (level: Level) =>
  SECTIONS.map((s) => ({ section: s, items: lessonsAt(level).filter((e) => e.section === s) })).filter((g) => g.items.length);
