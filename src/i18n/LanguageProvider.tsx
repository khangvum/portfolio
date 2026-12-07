import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  getInitialLocale,
  getCoatOfArmsPath,
  getLocalePath,
  getLocaleFromPath,
  isCoatOfArmsPath,
  translations,
} from "./config";
import { LanguageContext } from "./LanguageContext";

/**
 * @brief Provides locale state and translated content to the application.
 * @param children - Components that consume the language context.
 */
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState(getInitialLocale);

  useEffect(() => {
    const handlePopState = () => setLocaleState(getLocaleFromPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const content = translations[locale];
    document.documentElement.lang = locale;
    document.title = content.documentTitle;
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute("content", content.metaDescription);
  }, [locale]);

  const setLocale = useCallback(
    (nextLocale: typeof locale) => {
      const nextPath = isCoatOfArmsPath()
        ? getCoatOfArmsPath(nextLocale)
        : getLocalePath(nextLocale);

      if (nextLocale === locale) {
        if (window.location.pathname !== nextPath) {
          window.location.assign(nextPath);
        }

        return;
      }

      window.history.pushState({}, "", nextPath);
      setLocaleState(nextLocale);
      window.scrollTo({ top: 0 });
    },
    [locale],
  );

  const value = useMemo(
    () => ({ locale, translations: translations[locale], setLocale }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
