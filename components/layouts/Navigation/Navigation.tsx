"use client";

import { FunctionComponent, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import type { InternalLinkWithChildren } from "@/components/shapes";
import { addLocaleUriSegment } from "@/lib/i18n";
import { fallbackLng } from "@/lib/i18n/settings";
import { DEFAULT_HEADER_NAV_ITEMS } from "@/lib/api/defaults";
import styles from "./styles.module.css";

export interface NavigationProps {
  items?: InternalLinkWithChildren[];
  locale?: string;
  className?: string;
}

const Navigation: FunctionComponent<NavigationProps> = ({
  items,
  locale = fallbackLng,
  className,
}) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const navItems =
    items && items.length > 0
      ? items
      : DEFAULT_HEADER_NAV_ITEMS[locale] || DEFAULT_HEADER_NAV_ITEMS.en;

  return (
    <nav
      aria-label="Primary Navigation"
      className={clsx(styles.nav, className)}
    >
      <ul className={styles.list}>
        {navItems.map((item) => {
          const hasChildren = Boolean(
            item.children && item.children.length > 0
          );
          const isOpen = openId === item.id;
          const href = addLocaleUriSegment(locale, item.uri);

          return (
            <li
              key={item.id}
              className={styles.item}
              onMouseEnter={() => hasChildren && setOpenId(item.id)}
              onMouseLeave={() => hasChildren && setOpenId(null)}
            >
              <div className={styles.topRow}>
                <Link href={href} prefetch={false} className={styles.link}>
                  {item.title}
                </Link>
                {hasChildren && (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${item.title} submenu`}
                    className={styles.submenuToggle}
                    onClick={() =>
                      setOpenId((prev) => (prev === item.id ? null : item.id))
                    }
                  >
                    ▾
                  </button>
                )}
              </div>
              {hasChildren && isOpen && (
                <ul className={styles.sublist}>
                  {item.children?.map((child) => (
                    <li key={child.id} className={styles.subitem}>
                      <Link
                        href={addLocaleUriSegment(locale, child.uri)}
                        prefetch={false}
                        className={styles.sublink}
                      >
                        {child.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

Navigation.displayName = "Layout.Navigation";

export default Navigation;
