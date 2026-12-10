import { gql } from "graphql-request";
import { queryAPI } from "@/lib/fetch";
import { getSiteFromLocale } from "@/lib/i18n/site";
import { fallbackLng } from "@/lib/i18n/settings";
import { homepageFragment } from "@/lib/api/fragments/homepage";
import { pageFragment } from "@/lib/api/fragments/page";
import { allPageBlocksFragment } from "@/lib/api/fragments/content-blocks";
import { getDefaultPageData } from "@/lib/api/defaults";
import type { PageData } from "@/components/shapes";

export async function getEntryDataByUri(
  uri: string,
  section: string = "pages",
  type: string = "pages",
  locale: string = fallbackLng,
  previewToken?: string
): Promise<PageData | null> {
  const site = getSiteFromLocale(locale);
  const query = gql`
    ${homepageFragment}
    ${pageFragment}
    ${allPageBlocksFragment}
    query GetEntryByUri($site: [String], $uri: [String]) {
      entry(site: $site, uri: $uri) {
        ...homepageFragment
        ...pageFragment
      }
    }
  `;

  const data = await queryAPI<{ entry?: PageData | null }>(
    query,
    null,
    previewToken,
    {
      site: [site],
      uri: [uri],
    }
  );

  if (data?.entry?.id) {
    return data.entry;
  }

  const fallbackPage = getDefaultPageData(uri, locale);
  return {
    ...fallbackPage,
    sectionHandle: section,
    typeHandle: type,
  };
}
