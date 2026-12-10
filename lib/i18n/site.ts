import { fallbackLng } from "./settings";

export function getSiteFromLocale(locale: string = fallbackLng): string {
  return locale === fallbackLng ? "default" : locale;
}

export function getLocaleString(site: string = "default"): string {
  return site === "default" ? fallbackLng : site;
}
