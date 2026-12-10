import { FunctionComponent } from "react";
import Image from "next/image";
import type { FooterData } from "@/components/shapes";
import RichText from "@/components/atomic/RichText";
import FooterLinks from "@/components/molecules/FooterLinks";
import { DEFAULT_FOOTER_DATA } from "@/lib/api/defaults";
import styles from "./styles.module.css";

export interface FooterProps {
  data?: FooterData;
}

const Footer: FunctionComponent<FooterProps> = ({
  data = DEFAULT_FOOTER_DATA,
}) => {
  const { colophon, supportersLogo, supportersLogosAlt, links } = data;

  return (
    <footer className={styles.footer}>
      <FooterLinks links={links} />
      <div className={styles.main}>
        <div data-cy="colophon" className={styles.colophonBlock}>
          {colophon && <RichText html={colophon} className={styles.colophon} />}
        </div>
        {supportersLogo?.url && (
          <div className={styles.sponsorsBlock}>
            <Image
              src={supportersLogo.url}
              alt={supportersLogosAlt || supportersLogo.altText || ""}
              width={supportersLogo.width || 308}
              height={supportersLogo.height || 40}
              unoptimized
              className={styles.sponsorsLogo}
            />
          </div>
        )}
      </div>
    </footer>
  );
};

Footer.displayName = "Layout.Footer";

export default Footer;
