import { FunctionComponent } from "react";
import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import { fallbackLng } from "@/lib/i18n/settings";
import { isDefaultLocale } from "@/lib/i18n";
import styles from "./styles.module.css";

export interface BrandLogoProps {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  locale?: string;
  className?: string;
}

const BrandLogo: FunctionComponent<BrandLogoProps> = ({
  src = "/images/rubin-nsf-doe-triad.png",
  alt = "NSF–DOE Vera C. Rubin Observatory Homepage",
  width = 280,
  height = 56,
  locale = fallbackLng,
  className,
}) => {
  const homeHref = isDefaultLocale(locale) ? "/" : `/${locale}`;

  return (
    <Link
      href={homeHref}
      prefetch={false}
      className={clsx(styles.logoLink, className)}
      data-cy="logo"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        unoptimized
        className={styles.logoImage}
      />
    </Link>
  );
};

BrandLogo.displayName = "Atomic.BrandLogo";

export default BrandLogo;
