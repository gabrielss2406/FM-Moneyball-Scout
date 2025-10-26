import { create } from 'zustand';

interface LanguageState {
  language: string;
  setLanguage: (language: string) => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  language: (() => {
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('language');
      return savedLanguage || 'en'; // Default to 'en' if no language is saved
    }
    return 'en';
  })(),
  setLanguage: (language) => set(() => {
    localStorage.setItem('language', language);
    return { language };
  }),
}));
