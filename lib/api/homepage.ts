import { gql } from "graphql-request";
import { queryAPI } from "@/lib/fetch";
import { getSiteFromLocale } from "@/lib/i18n/site";
import { fallbackLng } from "@/lib/i18n/settings";
import { homepageFragment } from "@/lib/api/fragments/homepage";
import { allPageBlocksFragment } from "@/lib/api/fragments/content-blocks";
import { getDefaultHomepageData } from "@/lib/api/defaults";
import type { PageData } from "@/components/shapes";

export async function getHomepage(
  locale: string = fallbackLng,
  previewToken?: string
): Promise<PageData> {
  const site = getSiteFromLocale(locale);
  const query = gql`
    ${homepageFragment}
    ${allPageBlocksFragment}
    query GetHomepage($site: [String]) {
      entry(section: "homepage", site: $site) {
        ...homepageFragment
      }
    }
  `;

  const response = await queryAPI<{ entry?: PageData }>(
    query,
    null,
    previewToken,
    { site: [site] }
  );

  if (response?.entry?.id) {
    return response.entry;
  }

  return getDefaultHomepageData(locale);
}
