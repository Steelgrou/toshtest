import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import ru from './locales/ru.json';
import uzLatn from './locales/uz-latn.json';
import uzCyrl from './locales/uz-cyrl.json';

export const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'uz-latn', name: 'Uzbek (Latin)', nativeName: "O'zbekcha" },
  { code: 'uz-cyrl', name: 'Uzbek (Cyrillic)', nativeName: 'Ўзбекча' },
] as const;

export type LanguageCode = typeof languages[number]['code'];

const resources = {
  en: { translation: en },
  ru: { translation: ru },
  'uz-latn': { translation: uzLatn },
  'uz-cyrl': { translation: uzCyrl },
};

// Get saved language or default to 'en'
const savedLanguage = typeof window !== 'undefined' 
  ? localStorage.getItem('language') || 'en'
  : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
