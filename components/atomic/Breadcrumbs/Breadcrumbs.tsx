import { FunctionComponent } from "react";
import Link from "next/link";
import type { InternalLink } from "@/components/shapes";
import { addLocaleUriSegment } from "@/lib/i18n";
import { fallbackLng } from "@/lib/i18n/settings";
import styles from "./styles.module.css";

export interface BreadcrumbsProps {
  breadcrumbs?: InternalLink[];
  locale?: string;
}

const Breadcrumbs: FunctionComponent<BreadcrumbsProps> = ({
  breadcrumbs = [],
  locale = fallbackLng,
}) => {
  if (!breadcrumbs.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          const href = addLocaleUriSegment(locale, crumb.uri);
          return (
            <li key={crumb.id} className={styles.item}>
              {isLast ? (
                <span aria-current="page" className={styles.current}>
                  {crumb.title}
                </span>
              ) : (
                <Link href={href} className={styles.link}>
                  {crumb.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

Breadcrumbs.displayName = "Atomic.Breadcrumbs";

export default Breadcrumbs;
