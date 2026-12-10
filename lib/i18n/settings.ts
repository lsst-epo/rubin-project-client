export const fallbackLng = "en";
export const languages = [fallbackLng, "es"] as const;
export type SupportedLocale = (typeof languages)[number];
export const defaultNS = "translation";
export const namespaces = [defaultNS, "epo-react-lib"];
export const cookieName = "NEXT_LOCALE";
