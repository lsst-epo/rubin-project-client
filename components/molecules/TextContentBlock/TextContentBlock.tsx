import { FunctionComponent } from "react";
import Container from "@rubin-epo/epo-react-lib/Container";
import RichText from "@/components/atomic/RichText";
import styles from "./styles.module.css";

export interface TextContentBlockProps {
  text?: string;
  pageId?: string;
}

const TextContentBlock: FunctionComponent<TextContentBlockProps> = ({
  text,
}) => {
  if (!text) return null;

  return (
    <Container paddingSize="medium" className={styles.block}>
      <RichText html={text} />
    </Container>
  );
};

TextContentBlock.displayName = "Molecule.TextContentBlock";

export default TextContentBlock;
