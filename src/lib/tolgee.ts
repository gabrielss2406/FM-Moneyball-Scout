import { Tolgee, DevTools, FormatSimple } from "@tolgee/react";

// ✅ Lê diretamente do localStorage (mesma lógica do seu store)
const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    const savedLanguage = localStorage.getItem('language');
    console.log('📦 Initial language from localStorage:', savedLanguage);
    return savedLanguage || 'en';
  }
  return 'en';
};

console.log('=== TOLGEE INIT ===');
console.log('Environment:', import.meta.env.MODE);
console.log('API URL:', import.meta.env.VITE_APP_TOLGEE_API_URL);
console.log('Has API Key:', !!import.meta.env.VITE_APP_TOLGEE_API_KEY);
console.log('Initial language:', getInitialLanguage());

export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatSimple())
  .init({
    defaultLanguage: getInitialLanguage(), // ✅ Lê do localStorage
    fallbackLanguage: 'en',
    apiUrl: import.meta.env.VITE_APP_TOLGEE_API_URL,
    apiKey: import.meta.env.VITE_APP_TOLGEE_API_KEY,
    availableLanguages: ['en', 'pt-BR', 'es'], // ✅ Liste todos os idiomas disponíveis
  });

// ✅ Event listeners para debug
tolgee.on('loading', () => console.log('⏳ Tolgee: Loading translations...'));
tolgee.on('loaded', () => console.log('✅ Tolgee: Translations loaded!'));
tolgee.on('error', (error) => console.error('❌ Tolgee error:', error));
tolgee.on('languageChanged', (lang) => console.log('🌍 Tolgee: Language changed to', lang));

// ✅ Inicia o Tolgee
tolgee.run()
  .then(() => {
    console.log('🚀 Tolgee initialized successfully');
    console.log('Current language:', tolgee.getLanguage());
  })
  .catch((error) => {
    console.error('💥 Tolgee initialization failed:', error);
  });

// Debug (remova depois)
if (typeof window !== 'undefined') {
  (window as any).tolgee = tolgee;
}