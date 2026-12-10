import { gql } from "graphql-request";
import { queryAPI } from "@/lib/fetch";
import { getSiteFromLocale } from "@/lib/i18n/site";
import { fallbackLng } from "@/lib/i18n/settings";
import { DEFAULT_HEADER_NAV_ITEMS } from "@/lib/api/defaults";

export interface EntrySectionType {
  sectionHandle: string;
  typeHandle: string;
}

export async function getEntriesByLocale(
  locale: string = fallbackLng
): Promise<Array<{ uriSegments: string[] }>> {
  const site = getSiteFromLocale(locale);
  const query = gql`
    query EntriesByLocale($site: [String]) {
      entries(site: $site, section: ["pages"]) {
        uri
      }
    }
  `;

  const data = await queryAPI<{ entries?: Array<{ uri?: string | null }> }>(
    query,
    null,
    null,
    { site: [site] }
  );

  if (data?.entries && data.entries.length > 0) {
    return data.entries
      .filter((entry): entry is { uri: string } => Boolean(entry?.uri))
      .map(({ uri }) => ({
        uriSegments: uri.split("/").filter(Boolean),
      }));
  }

  const navItems =
    DEFAULT_HEADER_NAV_ITEMS[locale] || DEFAULT_HEADER_NAV_ITEMS.en;
  return navItems.map((item) => ({
    uriSegments: item.uri.split("/").filter(Boolean),
  }));
}

export async function getEntrySectionByUri(
  uri: string = "__home__",
  locale: string = fallbackLng
): Promise<EntrySectionType | null> {
  const site = getSiteFromLocale(locale);
  const query = gql`
    query EntrySectionByUri($uri: [String], $site: [String]) {
      entry(uri: $uri, site: $site) {
        sectionHandle
        typeHandle
      }
    }
  `;

  const data = await queryAPI<{ entry?: EntrySectionType | null }>(
    query,
    null,
    null,
    { uri: [uri], site: [site] }
  );

  if (data?.entry?.sectionHandle) {
    return data.entry;
  }

  const navItems =
    DEFAULT_HEADER_NAV_ITEMS[locale] || DEFAULT_HEADER_NAV_ITEMS.en;
  const knownUris = new Set<string>();
  navItems.forEach((item) => {
    knownUris.add(item.uri);
    item.children?.forEach((child) => knownUris.add(child.uri));
  });

  if (knownUris.has(uri)) {
    return {
      sectionHandle: "pages",
      typeHandle: "pages",
    };
  }

  return null;
}
