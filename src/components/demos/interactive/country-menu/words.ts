/** The menu's languages, each by its own name, and what the page's `lang` says for it. */
export const LANGS = ['en', 'de', 'es', 'fr', 'ar', 'hi', 'ja', 'pt', 'tr', 'zh'] as const
export type Lang = (typeof LANGS)[number]
export const SEVEN: readonly Lang[] = LANGS.slice(0, 7)
export const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
  tr: 'Türkçe',
  ar: 'العربية',
  hi: 'हिन्दी',
  ja: '日本語',
  zh: '简体中文',
}
export const LANG_TAGS: Record<Lang, string> = {
  en: 'en',
  de: 'de',
  es: 'es',
  pt: 'pt',
  fr: 'fr',
  tr: 'tr',
  ar: 'ar',
  hi: 'hi',
  ja: 'ja',
  zh: 'zh-Hans',
}

/** Split words into pieces that can animate independently without breaking joined scripts. */
export const lettersOf = (word: string) => word.match(/[\u0600-\u06ff]+|(?:[\u0915-\u0939\u0958-\u095f]\u093c?\u094d)*[\u0915-\u0939\u0958-\u095f]\u093c?[\u0900-\u0903\u093e-\u094d]*|[\u0904-\u0914][\u0900-\u0903]*|./gu) ?? []

export const WORDS = {
  feedback: { en: 'Feedback', de: 'Feedback', es: 'Comentarios', pt: 'Feedback', fr: 'Avis', tr: 'Geri bildirim', ar: 'ملاحظات', hi: 'फ़ीडबैक', ja: 'フィードバック', zh: '反馈' },
  follow: { en: 'Follow on X', de: 'Auf X folgen', es: 'Síguenos en X', pt: 'Seguir no X', fr: 'Suivre sur X', tr: "X'te takip et", ar: 'تابعنا على X', hi: 'X पर फ़ॉलो करें', ja: 'Xでフォロー', zh: '在 X 上关注' },
  theme: { en: 'Theme', de: 'Theme', es: 'Tema', pt: 'Tema', fr: 'Thème', tr: 'Tema', ar: 'المظهر', hi: 'थीम', ja: 'テーマ', zh: '主题' },
  columns: { en: 'Columns', de: 'Spalten', es: 'Columnas', pt: 'Colunas', fr: 'Colonnes', tr: 'Sütunlar', ar: 'الأعمدة', hi: 'कॉलम', ja: 'カラム', zh: '列' },
  language: { en: 'Language', de: 'Sprache', es: 'Idioma', pt: 'Idioma', fr: 'Langue', tr: 'Dil', ar: 'اللغة', hi: 'भाषा', ja: '言語', zh: '语言' },
  pricing: { en: 'Pricing', de: 'Preise', es: 'Precios', pt: 'Preços', fr: 'Tarifs', tr: 'Fiyatlar', ar: 'الأسعار', hi: 'कीमतें', ja: '料金', zh: '定价' },
  login: { en: 'Log in', de: 'Anmelden', es: 'Iniciar sesión', pt: 'Entrar', fr: 'Connexion', tr: 'Giriş yap', ar: 'تسجيل الدخول', hi: 'लॉग इन', ja: 'ログイン', zh: '登录' },
} satisfies Record<string, Record<Lang, string>>
