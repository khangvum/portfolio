import en from "./en.json";
import fr from "./fr.json";
import it from "./it.json";
import la from "./la.json";
import nl from "./nl.json";

/** @brief The complete shape of a locale translation resource. */
export type TranslationSet = typeof en;

/** @brief Translation resources registered for the application. */
const translationResources = {
  en,
  fr,
  it,
  la,
  nl,
} satisfies Record<string, TranslationSet>;

/** @brief A supported application locale. */
export type Locale = keyof typeof translationResources;

/** @brief Supported language codes derived from the translation registry. */
export const supportedLocales = Object.keys(translationResources) as Locale[];

/** @brief Translation resources indexed by supported locale. */
export const translations = translationResources;

/**
 * @brief Resolves a locale from a URL pathname.
 * @param pathname - The pathname to inspect.
 * @returns The matching locale, or English when unsupported.
 */
export const getLocaleFromPath = (
  pathname = window.location.pathname,
): Locale => {
  const pathLocale = pathname.split("/")[1];
  return supportedLocales.includes(pathLocale as Locale)
    ? (pathLocale as Locale)
    : "en";
};

/**
 * @brief Builds the canonical path for a locale.
 * @param locale - The locale to encode in the path.
 * @returns The locale path, with English using the root path.
 */
export const getLocalePath = (locale: Locale): string =>
  locale === "en" ? "/" : `/${locale}/`;

/**
 * @brief Builds the canonical path for the coat of arms page in a locale.
 * @param locale - The locale to encode in the path.
 * @returns The localized coat of arms page path.
 */
export const getCoatOfArmsPath = (locale: Locale): string =>
  locale === "en" ? "/coat-of-arms" : `/${locale}/coat-of-arms`;

/**
 * @brief Determines whether a pathname identifies the coat of arms page.
 * @param pathname - The pathname to inspect.
 * @returns Whether the pathname identifies the coat of arms page.
 */
export const isCoatOfArmsPath = (
  pathname = window.location.pathname,
): boolean =>
  supportedLocales.some(
    (locale) => pathname.replace(/\/+$/, "") === getCoatOfArmsPath(locale),
  );

/**
 * @brief Determines whether a pathname is a supported locale entry point.
 * @param pathname - The pathname to inspect.
 * @returns Whether the pathname identifies a supported locale.
 */
export const isSupportedLocalePath = (
  pathname = window.location.pathname,
): boolean =>
  supportedLocales.some((locale) => {
    const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
    const localePath = getLocalePath(locale).replace(/\/+$/, "") || "/";
    return (
      normalizedPathname === localePath ||
      normalizedPathname === getCoatOfArmsPath(locale)
    );
  });

/** @brief Resolves the locale used during the initial application render. */
export const getInitialLocale = (): Locale => getLocaleFromPath();
