// Re-export from the new language context for backwards compatibility
export { useLanguage, type Language } from '@/contexts/language-context';

// Legacy translation interface for backwards compatibility
export interface Translation {
  en: string;
  sv: string;
  es?: string;
  fr?: string;
  de?: string;
  pt?: string;
  ja?: string;
  ru?: string;
  zh?: string;
}

// Legacy helper function for components still using the old pattern
export function useLegacyTranslation() {
  const { language, setLanguage, t } = useLanguage();
  
  const legacyT = (translation: Translation): string => {
    // If the language exists in the translation object, use it
    if (translation[language]) {
      return translation[language];
    }
    // Fall back to English
    return translation.en || '';
  };

  return {
    language,
    changeLanguage: setLanguage,
    t: legacyT,
  };
}