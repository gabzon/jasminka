import hr from './hr';
import en from './en';

const translations = { hr, en } as const;

export type Lang = keyof typeof translations;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in translations) return lang as Lang;
  return 'hr';
}

export function useTranslations(lang: Lang) {
  return translations[lang];
}
