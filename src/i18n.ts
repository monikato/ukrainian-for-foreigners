// Interface languages. Ukrainian content (words, audio, video) is shared by all of them.
export const LANGS = ['en', 'es', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_LABEL: Record<Lang, string> = { en: 'EN', es: 'ES', zh: '中文' };
export const HTML_LANG: Record<Lang, string> = { en: 'en', es: 'es', zh: 'zh-Hans' };

/** Pick the string for a language from "en|es|zh". */
export const pick = (s: string, lang: Lang) => s.split('|')[LANGS.indexOf(lang)] ?? s.split('|')[0];

export const ui = {
  en: {
    siteName: 'Ї: Ukrainian for foreigners',
    nav: { levels: 'Levels', grammar: 'Grammar', vocabulary: 'Vocabulary', skills: 'Skills', culture: 'Culture', worksheets: 'Worksheets' },
    soon: 'Soon',
    comingSoon: 'Coming soon',
    langMenu: 'Language',
    skip: 'Skip to content',
    footerTag: 'Rules, exercises and worksheets for learners of Ukrainian.',
    footerLearn: 'Learn', footerShop: 'Shop', footerAbout: 'About',
    fLevels: 'Levels', fTest: 'Placement test', fVerbs: 'Verb reference',
    fWorksheets: 'Worksheets', fPacks: 'Packs', fPro: 'PRO',
    fTeachers: 'For teachers', fSuggest: 'Suggest a topic', fPrivacy: 'Privacy and cookies',
  },
  es: {
    siteName: 'Ї: Ukrainian for foreigners',
    nav: { levels: 'Niveles', grammar: 'Gramática', vocabulary: 'Vocabulario', skills: 'Destrezas', culture: 'Cultura', worksheets: 'Fichas' },
    soon: 'Pronto',
    comingSoon: 'Próximamente',
    langMenu: 'Idioma',
    skip: 'Ir al contenido',
    footerTag: 'Reglas, ejercicios y fichas para aprender ucraniano.',
    footerLearn: 'Aprender', footerShop: 'Tienda', footerAbout: 'Sobre nosotros',
    fLevels: 'Niveles', fTest: 'Prueba de nivel', fVerbs: 'Tabla de verbos',
    fWorksheets: 'Fichas', fPacks: 'Packs', fPro: 'PRO',
    fTeachers: 'Para profesores', fSuggest: 'Propón un tema', fPrivacy: 'Privacidad y cookies',
  },
  zh: {
    siteName: 'Ї: Ukrainian for foreigners',
    nav: { levels: '级别', grammar: '语法', vocabulary: '词汇', skills: '技能', culture: '文化', worksheets: '练习册' },
    soon: '即将推出',
    comingSoon: '即将推出',
    langMenu: '语言',
    skip: '跳到正文',
    footerTag: '乌克兰语规则、练习和练习册。',
    footerLearn: '学习', footerShop: '商店', footerAbout: '关于',
    fLevels: '级别', fTest: '水平测试', fVerbs: '动词表',
    fWorksheets: '练习册', fPacks: '套装', fPro: 'PRO',
    fTeachers: '教师专区', fSuggest: '建议主题', fPrivacy: '隐私与 Cookie',
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/** Path of the same page in another language: /en/a0/alphabet/ -> /es/a0/alphabet/ */
export const swapLang = (path: string, to: Lang) => path.replace(/^\/(en|es|zh)(?=\/|$)/, '/' + to);
