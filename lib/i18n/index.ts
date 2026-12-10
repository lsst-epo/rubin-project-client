import { getLocale } from "next-intl/server";
import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next/initReactI18next";
import { fallbackLng } from "./settings";
import { getOptions } from "./options";
import { loadResources } from "./resources";

const initI18next = async (lng: string, ns: string | string[]) => {
  const i18nInstance = createInstance();
  await i18nInstance
    .use(initReactI18next)
    .use(loadResources)
    .init(getOptions(lng, ns));
  return i18nInstance;
};

export async function useTranslation(
  lng?: string,
  ns: string | string[] = "translation",
  options: { keyPrefix?: string } = {}
) {
  let locale = lng;
  if (!locale) {
    try {
      locale = await getLocale();
    } catch {
      locale = fallbackLng;
    }
  }
  const i18nextInstance = await initI18next(locale, ns);

  return {
    t: i18nextInstance.getFixedT(
      locale,
      Array.isArray(ns) ? ns[0] : ns,
      options.keyPrefix
    ),
    i18n: i18nextInstance,
  };
}

export const isDefaultLocale = (locale: string) => locale === fallbackLng;

const shiftToSegments = (segments: Array<string>) => {
  if (segments[0] === "") {
    segments.shift();
    shiftToSegments(segments);
  }
};

export const addLocaleUriSegment = (
  locale = fallbackLng,
  uri: string,
  options: {
    includeLeadingSlash?: boolean;
  } = { includeLeadingSlash: true }
) => {
  const segments = uri.split("/");

  shiftToSegments(segments);

  if (segments[0] === locale) {
    return segments.join("/");
  }

  if (!isDefaultLocale(locale)) {
    segments.unshift(locale);
  }

  const { includeLeadingSlash = true } = options;
  if (includeLeadingSlash) {
    segments.unshift("");
  }

  return segments.join("/");
};

export {
  loadResources,
  useTranslation as serverTranslation,
  useTranslation as getServerTranslation,
};
