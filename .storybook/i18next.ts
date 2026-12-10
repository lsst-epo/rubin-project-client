import { initReactI18next } from "react-i18next";
import i18n from "i18next";
import en from "../lib/i18n/localeStrings/en/translation.json";
import es from "../lib/i18n/localeStrings/es/translation.json";

const supportedLngs = ["en", "es"];

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    lng: "en",
    fallbackLng: "en",
    defaultNS: "translation",
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    supportedLngs,
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
  });
}

export default i18n;
