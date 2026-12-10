import { FunctionComponent } from "react";
import Container from "@rubin-epo/epo-react-lib/Container";
import type { InternalLink, PageData } from "@/components/shapes";
import Breadcrumbs from "@/components/atomic/Breadcrumbs";
import PageHeader from "@/components/atomic/PageHeader";
import ContentBlockFactory from "@/components/molecules/ContentBlockFactory";
import { fallbackLng } from "@/lib/i18n/settings";
import styles from "./styles.module.css";

export interface PageTemplateProps {
  data: PageData;
  section?: string;
  breadcrumbs?: InternalLink[];
  locale?: string;
  overrideLocale?: string;
  searchParams?: Record<string, string | string[] | undefined>;
}

const PageTemplate: FunctionComponent<PageTemplateProps> = ({
  data: { id, title, description, contentBlocks = [] },
  breadcrumbs = [],
  locale = fallbackLng,
}) => {
  return (
    <Container className={styles.pageContainer}>
      <Breadcrumbs breadcrumbs={breadcrumbs} locale={locale} />
      <PageHeader title={title} description={description} />
      {contentBlocks.map((block) => {
        if (!block.id || !block.typeHandle) return null;
        return (
          <ContentBlockFactory
            key={block.id}
            type={block.typeHandle}
            data={block}
            pageId={id}
          />
        );
      })}
    </Container>
  );
};

PageTemplate.displayName = "Template.Page";

export default PageTemplate;
