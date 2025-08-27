import { useState, useEffect } from 'react';

export type Language = 'en' | 'sv';

export interface Translation {
  en: string;
  sv: string;
}

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (newLanguage: Language) => {
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const t = (translation: Translation): string => {
    return translation[language] || translation.en;
  };

  return {
    language,
    changeLanguage,
    t,
  };
}