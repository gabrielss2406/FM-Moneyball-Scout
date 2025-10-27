import { Tolgee, DevTools, TolgeeProvider, FormatSimple } from "@tolgee/react";
import { useLanguageStore } from "../store/languageStore"; // Import the language store

console.log('=== TOLGEE DEBUG ===');
console.log('Environment:', import.meta.env.MODE);
console.log('API URL:', import.meta.env.VITE_APP_TOLGEE_API_URL);
console.log('API Key exists:', import.meta.env.VITE_APP_TOLGEE_API_KEY);
console.log('Default language:', useLanguageStore.getState().language);

export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatSimple())
  .init({
    defaultLanguage: useLanguageStore.getState().language,
    apiUrl: import.meta.env.VITE_APP_TOLGEE_API_URL,
    apiKey: import.meta.env.VITE_APP_TOLGEE_API_KEY,
  });

tolgee.on('loading', () => console.log('Tolgee: Loading translations...'));
tolgee.on('loaded', () => console.log('Tolgee: Translations loaded!'));
tolgee.on('error', (error) => console.error('Tolgee error:', error));
tolgee.on('languageChanged', (lang) => console.log('Tolgee: Language changed to', lang));

tolgee.run().then(() => {
  console.log('🚀 Tolgee run completed');
  console.log('📚 Current language:', tolgee.getLanguage());
  console.log('📦 Available languages:', tolgee.getAvailableLanguages());
}).catch(error => {
  console.error('💥 Tolgee run failed:', error);
});