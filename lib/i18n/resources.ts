import resourcesToBackend from "i18next-resources-to-backend";
import { fallbackLng } from "./settings";

type ResourceLoader = () => Promise<{ default: Record<string, unknown> }>;

const resources: Record<string, Record<string, ResourceLoader>> = {
  en: {
    translation: () => import("./localeStrings/en/translation.json"),
  },
  es: {
    translation: () => import("./localeStrings/es/translation.json"),
  },
};

export const loadResources = resourcesToBackend(
  (language: string, namespace: string, callback) => {
    const loader =
      resources[language]?.[namespace] ??
      resources[fallbackLng]?.[namespace] ??
      resources[fallbackLng]?.translation;

    if (!loader) {
      callback(new Error(`No resources for ${language}/${namespace}`), null);
      return;
    }

    loader()
      .then(({ default: bundle }) => callback(null, bundle))
      .catch((error) => callback(error, null));
  }
);
