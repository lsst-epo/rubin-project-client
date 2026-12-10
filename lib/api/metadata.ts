import { gql } from "graphql-request";
import { queryAPI } from "@/lib/fetch";
import { getSiteFromLocale } from "@/lib/i18n/site";
import { fallbackLng } from "@/lib/i18n/settings";
import { makeBreadcrumbs } from "@/helpers";
import { getDefaultPageData } from "@/lib/api/defaults";
import type { Image, InternalLink } from "@/components/shapes";

export interface EntryMetadataResult {
  entry?: {
    title: string;
    description?: string | null;
    image?: Image[];
  } | null;
}

export async function getEntryMetadataByUri(
  uri: string,
  locale: string = fallbackLng
): Promise<EntryMetadataResult> {
  const site = getSiteFromLocale(locale);
  const query = gql`
    query EntryMetadataByUri($uri: [String], $site: [String]) {
      entry(uri: $uri, site: $site) {
        title
        ... on pages_pages_Entry {
          description: title
        }
      }
    }
  `;

  const data = await queryAPI<EntryMetadataResult>(query, null, null, {
    uri: [uri],
    site: [site],
  });

  if (data?.entry?.title) {
    return data;
  }

  const fallback = getDefaultPageData(uri, locale);
  return {
    entry: {
      title: fallback.title,
      description: fallback.description,
      image: [],
    },
  };
}

export async function getBreadcrumbsById(
  id: number,
  locale: string = fallbackLng,
  uri?: string
): Promise<InternalLink[]> {
  const site = getSiteFromLocale(locale);
  const query = gql`
    query BreadcrumbsById($id: [QueryArgument], $site: [String]) {
      entries(ancestorOf: $id, site: $site) {
        id
        title
        uri
      }
    }
  `;

  const data = await queryAPI<{ entries?: InternalLink[] }>(query, null, null, {
    id: [id],
    site: [site],
  });

  if (data?.entries && data.entries.length > 0) {
    return data.entries;
  }

  if (uri) {
    return makeBreadcrumbs(uri);
  }

  return [];
}
