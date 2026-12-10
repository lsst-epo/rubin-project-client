import { FunctionComponent } from "react";
import { clsx } from "clsx";
import styles from "./styles.module.css";

export interface BannerProps {
  text: string;
  theme?: "info" | "warning";
  stickyPosition?: "top" | "bottom";
  className?: string;
}

const Banner: FunctionComponent<BannerProps> = ({
  text,
  theme = "info",
  stickyPosition,
  className,
}) => {
  return (
    <aside
      role="status"
      aria-live="polite"
      className={clsx(
        styles.banner,
        theme === "warning" ? styles.warning : styles.info,
        stickyPosition === "bottom" && styles.stickyBottom,
        stickyPosition === "top" && styles.stickyTop,
        className
      )}
    >
      <p className={styles.text}>{text}</p>
    </aside>
  );
};

Banner.displayName = "Atomic.Banner";

export default Banner;
