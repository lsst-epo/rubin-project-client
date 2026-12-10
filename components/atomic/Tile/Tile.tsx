"use client";

import { FunctionComponent, ReactNode, useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import type { Image as ImageShape, MixedLinkData } from "@/components/shapes";
import styles from "./styles.module.css";

export interface TileFooter {
  button?: string;
  sticker?: ReactNode;
}

export interface TileProps {
  className?: string;
  footer?: TileFooter;
  image?: ImageShape;
  isFeature?: boolean;
  link?: string | MixedLinkData;
  pretitle?: ReactNode;
  subtitle?: ReactNode;
  title?: string;
  text?: string;
  type?: string;
}

const Tile: FunctionComponent<TileProps> = ({
  className,
  footer,
  image,
  isFeature = false,
  link,
  pretitle,
  subtitle,
  title,
  text,
  type = "related",
}) => {
  const uid = useId();
  const href = typeof link === "string" ? link : link?.url;

  const content = (
    <article
      aria-labelledby={title ? uid : undefined}
      className={clsx(
        styles.tile,
        isFeature && styles.featured,
        styles[type],
        className
      )}
    >
      {image?.url && (
        <div className={styles.imageWrapper}>
          <Image
            src={image.url}
            alt={image.altText || title || ""}
            width={image.width || 640}
            height={image.height || 360}
            unoptimized
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.body}>
        {pretitle && <div className={styles.pretitle}>{pretitle}</div>}
        {title && (
          <h2 id={uid} className={styles.title}>
            {title}
          </h2>
        )}
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        {text && <p className={styles.text}>{text}</p>}
        {footer && (
          <div className={styles.footer}>
            {footer.button && (
              <span className={styles.ctaButton}>{footer.button}</span>
            )}
            {footer.sticker && <div>{footer.sticker}</div>}
          </div>
        )}
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className={styles.cardLink}>
        {content}
      </Link>
    );
  }

  return content;
};

Tile.displayName = "Atomic.Tile";

export default Tile;
