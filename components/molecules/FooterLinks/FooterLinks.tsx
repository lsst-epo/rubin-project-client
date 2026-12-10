import { FunctionComponent } from "react";
import Link from "next/link";
import styles from "./styles.module.css";

export interface FooterLinkItem {
  id: string;
  title: string;
  href: string;
  external?: boolean;
}

export interface FooterLinksProps {
  links: FooterLinkItem[];
  ariaLabel?: string;
}

const FooterLinks: FunctionComponent<FooterLinksProps> = ({
  links,
  ariaLabel = "Footer Links",
}) => {
  if (!links.length) return null;

  return (
    <nav aria-label={ariaLabel} className={styles.nav}>
      <ul className={styles.list}>
        {links.map((item) => (
          <li key={item.id} className={styles.item}>
            {item.external ? (
              <a
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  item.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className={styles.link}
              >
                {item.title}
              </a>
            ) : (
              <Link href={item.href} prefetch={false} className={styles.link}>
                {item.title}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

FooterLinks.displayName = "Molecule.FooterLinks";

export default FooterLinks;
