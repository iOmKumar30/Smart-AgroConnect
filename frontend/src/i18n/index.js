import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

// Translation resources (add more files as you scale)
// import bn from "./locales/bn/translation.json";
import en from "./locales/en/translation.json";
// import gu from "./locales/gu/translation.json";
import hi from "./locales/hi/translation.json";
/*import kn from "./locales/kn/translation.json";
import ml from "./locales/ml/translation.json";
import mr from "./locales/mr/translation.json";
import ory from "./locales/or/translation.json"; // Odia
import pa from "./locales/pa/translation.json";
import ta from "./locales/ta/translation.json";
import te from "./locales/te/translation.json"; */

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
     /*  bn: { translation: bn },
      ta: { translation: ta },
      te: { translation: te },
      mr: { translation: mr },
      gu: { translation: gu },
      kn: { translation: kn },
      ml: { translation: ml },
      pa: { translation: pa },
      or: { translation: ory } */
    },
    fallbackLng: "en",
    supportedLngs: [
      "en",
      "hi",
      /* "bn",
      "ta",
      "te",
      "mr",
      "gu",
      "kn",
      "ml",
      "pa",
      "or", */
    ],
    interpolation: { escapeValue: false },
    detection: {
      order: [
        "localStorage",
        "cookie",
        "navigator",
        "htmlTag",
        "path",
        "subdomain",
      ],
      caches: ["localStorage", "cookie"],
    },
    react: { useSuspense: true },
  });

export default i18n;
