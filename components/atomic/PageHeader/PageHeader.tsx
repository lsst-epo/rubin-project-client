import { FunctionComponent } from "react";
import { clsx } from "clsx";
import styles from "./styles.module.css";

export interface PageHeaderProps {
  title: string;
  description?: string | null;
  eyebrow?: string;
  variant?: "default" | "hero";
  className?: string;
}

const PageHeader: FunctionComponent<PageHeaderProps> = ({
  title,
  description,
  eyebrow,
  variant = "default",
  className,
}) => {
  return (
    <header
      className={clsx(
        styles.header,
        variant === "hero" ? styles.hero : styles.default,
        className
      )}
    >
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.title}>{title}</h1>
      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
};

PageHeader.displayName = "Atomic.PageHeader";

export default PageHeader;
