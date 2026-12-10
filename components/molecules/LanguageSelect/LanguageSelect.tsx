"use client";

import { FunctionComponent } from "react";
import { useTranslation } from "react-i18next";
import { clsx } from "clsx";
import { fallbackLng, languages } from "@/lib/i18n/settings";
import styles from "./styles.module.css";

export interface LanguageSelectProps {
  id?: string;
  locale?: string;
  currentPath?: string;
  className?: string;
}

const LanguageSelect: FunctionComponent<LanguageSelectProps> = ({
  id = "langSelect",
  locale = fallbackLng,
  currentPath = "/",
  className,
}) => {
  const { t, i18n } = useTranslation();
  const activeLocale = i18n.resolvedLanguage || locale;

  const handleLanguageChange = (nextLocale: string) => {
    if (nextLocale === activeLocale) return;
    void i18n.changeLanguage(nextLocale);

    if (typeof document !== "undefined") {
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=${
        100 * 24 * 60 * 60
      }`;
    }

    if (typeof window !== "undefined") {
      const normalized = currentPath.replace(/^\/(en|es)(\/|$)/, "/");
      const targetPath =
        nextLocale === fallbackLng
          ? normalized
          : `/${nextLocale}${normalized === "/" ? "" : normalized}`;
      window.location.assign(targetPath);
    }
  };

  return (
    <div id={id} className={clsx(styles.wrapper, className)}>
      <span className="a-hidden">{t("localize-content")}</span>
      <div
        role="group"
        aria-label={t("language-select-label")}
        className={styles.group}
      >
        {languages.map((lng) => {
          const isActive = activeLocale === lng;
          return (
            <button
              key={lng}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleLanguageChange(lng)}
              className={clsx(styles.button, isActive && styles.active)}
            >
              {lng.toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

LanguageSelect.displayName = "Molecule.LanguageSelect";

export default LanguageSelect;
