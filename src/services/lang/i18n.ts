import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./en.json";
import ar from "./ar.json";

export const defaultNS = "en";
export const resources = { en, ar } as const;

export const langs = ["en", "ar"];

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    detection: {
      order: ["localStorage", "cookie", "navigator"],
      caches: ["localStorage", "cookie"],
    },
    supportedLngs: langs,
    fallbackLng: "en",
    defaultNS: "translation",
    interpolation: { escapeValue: false },
  });

export default i18n;
