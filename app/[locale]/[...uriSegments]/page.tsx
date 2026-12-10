import { FunctionComponent } from "react";
import { notFound, redirect, RedirectType } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getBreadcrumbsById } from "@/lib/api/metadata";
import { getEntrySectionByUri } from "@/lib/api/entries";
import { getEntryDataByUri } from "@/lib/api/entry";
import PageTemplate, {
  type PageTemplateProps,
} from "@/components/templates/Page";
import Banner from "@/components/atomic/Banner";
import { getServerTranslation } from "@/lib/i18n";
import type { UriSegmentProps, WithSearchParams } from "@/types/global";

const sectionMap: Record<string, FunctionComponent<PageTemplateProps>> = {
  pages: PageTemplate,
};

const pageMap: Record<string, FunctionComponent<PageTemplateProps>> = {
  pages: PageTemplate,
};

const UriSegmentsPage: FunctionComponent<
  WithSearchParams<UriSegmentProps>
> = async ({ params, searchParams }) => {
  const { locale, uriSegments } = await params;
  const resolvedSearchParams = (await searchParams) || {};
  setRequestLocale(locale);

  const uri = uriSegments.join("/");
  const FALLBACK_LOCALE = "en";
  let overrideLocale = "";
  let entrySectionType = await getEntrySectionByUri(uri, locale);
  const { t } = await getServerTranslation(locale);

  if (!entrySectionType) {
    if (locale !== FALLBACK_LOCALE) {
      entrySectionType = await getEntrySectionByUri(uri, FALLBACK_LOCALE);
      if (!entrySectionType) {
        notFound();
      } else {
        overrideLocale = FALLBACK_LOCALE;
      }
    } else {
      notFound();
    }
  }

  const { sectionHandle: section, typeHandle: type } = entrySectionType;
  const data = await getEntryDataByUri(
    uri,
    section,
    type,
    overrideLocale || locale
  );

  if (data?.typeHandle === "redirectPage" && data?.linkTo?.url) {
    redirect(data.linkTo.url, RedirectType.replace);
  }

  const currentId = data?.id;

  if (!currentId || !data) {
    notFound();
  }

  const numericId = Number.parseInt(currentId, 10);
  const breadcrumbs = await getBreadcrumbsById(
    Number.isNaN(numericId) ? 0 : numericId,
    locale,
    uri
  );
  const Template = sectionMap[section] || pageMap[type] || PageTemplate;

  return (
    <>
      <Template
        {...{
          section,
          breadcrumbs,
          data,
          locale,
          searchParams: resolvedSearchParams,
          overrideLocale,
        }}
      />
      {overrideLocale && (
        <Banner
          text={t("locale-fallback.banner")}
          theme="warning"
          stickyPosition="bottom"
        />
      )}
    </>
  );
};

export default UriSegmentsPage;
