import { FunctionComponent } from "react";
import type { InternalLinkWithChildren } from "@/components/shapes";
import BrandLogo from "@/components/atomic/BrandLogo";
import LanguageSelect from "@/components/molecules/LanguageSelect";
import Navigation from "@/components/layouts/Navigation";
import { fallbackLng } from "@/lib/i18n/settings";
import styles from "./styles.module.css";

export interface HeaderProps {
  locale?: string;
  navItems?: InternalLinkWithChildren[];
  logoSrc?: string;
  logoAlt?: string;
}

const Header: FunctionComponent<HeaderProps> = ({
  locale = fallbackLng,
  navItems,
  logoSrc = "/images/rubin-nsf-doe-row.png",
  logoAlt = "NSF–DOE Vera C. Rubin Observatory Homepage",
}) => {
  return (
    <header className={styles.header}>
      <div className={styles.upperBar}>
        <div className={styles.upperInner}>
          <BrandLogo src={logoSrc} alt={logoAlt} locale={locale} />
          <div className={styles.controls}>
            <LanguageSelect locale={locale} />
          </div>
        </div>
      </div>
      <div className={styles.lowerBar}>
        <div className={styles.lowerInner}>
          <Navigation locale={locale} items={navItems} />
        </div>
      </div>
    </header>
  );
};

Header.displayName = "Layout.Header";

export default Header;
