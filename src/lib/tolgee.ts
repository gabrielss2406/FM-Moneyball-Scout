import { Tolgee, DevTools, TolgeeProvider, FormatSimple } from "@tolgee/react";
import { useLanguageStore } from "../store/languageStore"; // Import the language store

export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatSimple())
  .init({
    defaultLanguage: useLanguageStore.getState().language,
    apiUrl: import.meta.env.VITE_APP_TOLGEE_API_URL,
    apiKey: import.meta.env.VITE_APP_TOLGEE_API_KEY,
  });
