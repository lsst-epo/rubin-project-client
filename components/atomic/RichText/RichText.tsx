import { FunctionComponent } from "react";
import { clsx } from "clsx";
import styles from "./styles.module.css";

export interface RichTextProps {
  html: string;
  className?: string;
}

const RichText: FunctionComponent<RichTextProps> = ({ html, className }) => {
  return (
    <div
      data-cy="rich-text-content"
      className={clsx(styles.richText, className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

RichText.displayName = "Atomic.RichText";

export default RichText;
