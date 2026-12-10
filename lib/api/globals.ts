import { gql } from "graphql-request";
import { queryAPI } from "@/lib/fetch";
import { getSiteFromLocale } from "@/lib/i18n/site";
import { fallbackLng } from "@/lib/i18n/settings";
import {
  DEFAULT_FOOTER_DATA,
  DEFAULT_HEADER_NAV_ITEMS,
  getDefaultSiteInfo,
} from "@/lib/api/defaults";
import type {
  Category,
  FooterData,
  InternalLinkWithChildren,
  RootPage,
  SiteInfo,
} from "@/components/shapes";

export interface GlobalPayload {
  categories: Category[];
  headerNavItems: InternalLinkWithChildren[];
  localeInfo: {
    locale: string;
    language: string;
    localized: Array<{ uri: string; language: string }>;
  };
  rootPages: RootPage[];
  siteInfo: SiteInfo;
  footer: FooterData;
}

interface RawGlobalResponse {
  pageTree?: InternalLinkWithChildren[];
  globals?: Array<Partial<SiteInfo> & { handle?: string }>;
  allCategories?: Category[];
}

export async function getGlobalData(
  locale: string = fallbackLng
): Promise<GlobalPayload> {
  const site = getSiteFromLocale(locale);
  const query = gql`
    query GlobalData($site: [String]) {
      pageTree: entries(section: "pages", site: $site, level: 1) {
        id
        title
        uri
        children {
          id
          title
          uri
        }
      }
      globals: globalSets(site: $site) {
        ... on siteInfo_GlobalSet {
          language
          name
          handle
          siteTitle
          siteDescription
        }
      }
      allCategories: categories(site: $site) {
        id
        slug
        groupHandle
        title
      }
    }
  `;

  const data = await queryAPI<RawGlobalResponse>(query, null, null, {
    site: [site],
  });

  const defaultSiteInfo = getDefaultSiteInfo(locale);
  const craftSiteInfo = data?.globals?.find(
    (item) => item?.handle === "siteInfo"
  );

  const siteInfo: SiteInfo = {
    ...defaultSiteInfo,
    ...craftSiteInfo,
    siteImage:
      craftSiteInfo?.siteImage && craftSiteInfo.siteImage.length > 0
        ? craftSiteInfo.siteImage
        : defaultSiteInfo.siteImage,
  };

  const headerNavItems =
    data?.pageTree && data.pageTree.length > 0
      ? data.pageTree
      : DEFAULT_HEADER_NAV_ITEMS[locale] || DEFAULT_HEADER_NAV_ITEMS.en;

  return {
    categories: data?.allCategories || [],
    headerNavItems,
    localeInfo: {
      locale,
      language: locale,
      localized: [
        { uri: "__home__", language: "en" },
        { uri: "__home__", language: "es" },
      ],
    },
    rootPages: [],
    siteInfo,
    footer: DEFAULT_FOOTER_DATA,
  };
}

/**
 * This data should be swapped out with the response from your Craft GQL API endpoint
 */

export async function getOrganizationData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vera C. Rubin Observatory",
    url: "https://rubinobservatory.org",
    logo: "/images/rubin-nsf-doe-row.png",
  };
}
