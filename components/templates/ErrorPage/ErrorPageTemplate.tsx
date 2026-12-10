import { FunctionComponent } from "react";
import Container from "@rubin-epo/epo-react-lib/Container";
import PageHeader from "@/components/atomic/PageHeader";
import RichText from "@/components/atomic/RichText";
import styles from "./styles.module.css";

export interface ErrorPageTemplateProps {
  data: {
    id?: string;
    title: string;
    text?: string;
    uri?: string;
  };
}

const ErrorPageTemplate: FunctionComponent<ErrorPageTemplateProps> = ({
  data: { title, text },
}) => {
  return (
    <Container className={styles.errorContainer}>
      <PageHeader title={title} eyebrow="Error" />
      {text && <RichText html={text} />}
    </Container>
  );
};

ErrorPageTemplate.displayName = "Template.ErrorPage";

export default ErrorPageTemplate;
