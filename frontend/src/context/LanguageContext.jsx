import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import i18n from "../i18n";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(i18n.language || "en");
  const changeLanguage = useCallback(async (lng) => {
    await i18n.changeLanguage(lng);
    setLang(lng);
    document.documentElement.lang = lng;
  }, []);

  const value = useMemo(
    () => ({ lang, changeLanguage }),
    [lang, changeLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
