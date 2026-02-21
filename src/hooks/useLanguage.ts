import { useTranslation } from 'react-i18next';
import { languages, LanguageCode } from '@/i18n';

export function useLanguage() {
  const { i18n } = useTranslation();

  const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];

  const changeLanguage = (code: LanguageCode) => {
    i18n.changeLanguage(code);
    localStorage.setItem('language', code);
  };

  return {
    currentLanguage,
    languages,
    changeLanguage,
    currentCode: i18n.language as LanguageCode,
  };
}
