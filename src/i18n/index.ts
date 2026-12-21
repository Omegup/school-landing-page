import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import fr_common from "./locales/fr/common.json";
import fr_hero from "./locales/fr/hero.json";
import fr_features from "./locales/fr/features.json";
import fr_contact from "./locales/fr/contact.json";
import en_common from "./locales/en/common.json";
import en_hero from "./locales/en/hero.json";
import en_features from "./locales/en/features.json";
import en_contact from "./locales/en/contact.json";
import ar_common from "./locales/ar/common.json";
import ar_hero from "./locales/ar/hero.json";
import ar_features from "./locales/ar/features.json";
import ar_contact from "./locales/ar/contact.json";

const resources = {
  fr: {
    common: fr_common,
    hero: fr_hero,
    features: fr_features,
    contact: fr_contact,
  },
  en: {
    common: en_common,
    hero: en_hero,
    features: en_features,
    contact: en_contact,
  },
  ar: {
    common: ar_common,
    hero: ar_hero,
    features: ar_features,
    contact: ar_contact,
  },
} satisfies Record<
  "fr" | "en" | "ar",
  {
    common: typeof fr_common;
    hero: typeof fr_hero;
    features: typeof fr_features;
    contact: typeof fr_contact;
  }
>;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "fr",
    supportedLngs: Object.keys(resources),
    load: "languageOnly",
    defaultNS: "common",
    detection: {
      order: ["querystring", "localStorage", "htmlTag"],
      lookupQuerystring: "lang",
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

export default i18n;
