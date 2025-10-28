import { useLanguageStore } from "@/store/languageStore";
import { Tolgee, DevTools, FormatSimple } from "@tolgee/react";

const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage || 'pt-BR';
  }
  return 'pt-BR';
};

const isDev = import.meta.env.VITE_ENV === 'development';
console.log(isDev)

export const tolgee = Tolgee()
  .use(FormatSimple())
  .use(isDev ? DevTools() : undefined)
  .init({
    defaultLanguage: isDev 
      ? useLanguageStore.getState().language 
      : getInitialLanguage(),
    fallbackLanguage: 'en',
    availableLanguages: ['en', 'pt-BR', 'es'],
    
    ...(isDev ? {
      apiUrl: import.meta.env.VITE_APP_TOLGEE_API_URL,
      apiKey: import.meta.env.VITE_APP_TOLGEE_API_KEY,
    } : {
      staticData: {
        'pt-BR': async () => (await import('../../i18n/pt-BR.json')).default,
        en: async () => (await import('../../i18n/en-US.json')).default,
        es: async () => (await import('../../i18n/es-ES.json')).default,
      }
    })
  });