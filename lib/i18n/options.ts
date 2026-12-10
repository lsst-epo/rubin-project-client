import type { InitOptions } from "i18next";
import { defaultNS, fallbackLng, languages } from "./settings";

export function getOptions(
  lng: string = fallbackLng,
  ns: string | string[] = defaultNS
): InitOptions {
  return {
    supportedLngs: languages,
    fallbackLng,
    lng,
    fallbackNS: defaultNS,
    defaultNS,
    ns,
    load: "languageOnly",
    react: {
      transSupportBasicHtmlNodes: true,
    },
    interpolation: {
      escapeValue: false,
    },
  };
}
