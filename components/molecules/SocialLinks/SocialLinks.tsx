import { FunctionComponent } from "react";
import styles from "./styles.module.css";

export interface SocialLinksProps {
  socials: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
  };
  ariaLabel?: string;
}

const SOCIAL_ITEMS = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "twitter", label: "X (Twitter)" },
  { key: "youtube", label: "YouTube" },
] as const;

const SocialLinks: FunctionComponent<SocialLinksProps> = ({
  socials,
  ariaLabel = "Vera C. Rubin Observatory Social Media",
}) => {
  const entries = SOCIAL_ITEMS.filter((item) => Boolean(socials[item.key]));
  if (!entries.length) return null;

  return (
    <div className={styles.wrapper} aria-label={ariaLabel}>
      <ul className={styles.list}>
        {entries.map((item) => {
          const href = socials[item.key];
          if (!href) return null;
          return (
            <li key={item.key} className={styles.item}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={`Visit the Rubin Observatory on ${item.label}`}
                className={styles.link}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

SocialLinks.displayName = "Molecule.SocialLinks";

export default SocialLinks;
