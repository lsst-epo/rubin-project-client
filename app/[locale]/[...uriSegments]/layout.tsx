import { FC, PropsWithChildren } from "react";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { striptags } from "@/helpers";
import { getEntriesByLocale, getEntrySectionByUri } from "@/lib/api/entries";
import { getEntryMetadataByUri } from "@/lib/api/metadata";
import type {
  LocaleProps,
  UriSegmentProps,
  WithSearchParams,
} from "@/types/global";

const metadataMap: Record<
  string,
  (
    props: WithSearchParams<UriSegmentProps>,
    parent?: ResolvingMetadata
  ) => Promise<Metadata>
> = {};

export async function generateMetadata(
  { params, searchParams }: WithSearchParams<UriSegmentProps>,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { locale, uriSegments } = await params;
  const uri = uriSegments.join("/");
  const FALLBACK_LOCALE = "en";

  let entrySectionType = await getEntrySectionByUri(uri, locale);

  if (!entrySectionType) {
    if (locale !== FALLBACK_LOCALE) {
      entrySectionType = await getEntrySectionByUri(uri, FALLBACK_LOCALE);
      if (!entrySectionType) {
        notFound();
      }
    } else {
      notFound();
    }
  }

  const { typeHandle } = entrySectionType;

  if (metadataMap[typeHandle]) {
    return metadataMap[typeHandle](
      { params: { locale, uriSegments }, searchParams },
      parent
    );
  }

  let metadata = await getEntryMetadataByUri(uri, locale);

  if (!metadata?.entry) {
    metadata = await getEntryMetadataByUri(uri, FALLBACK_LOCALE);
    if (locale !== FALLBACK_LOCALE && !metadata?.entry) {
      notFound();
    }
  }

  if (!metadata?.entry) {
    notFound();
  }

  const { title, description, image = [] } = metadata.entry;
  const previousImages = (await parent).openGraph?.images || [];
  const featuredImage = image[0]
    ? {
        url: image[0].url,
        width: image[0].width,
        height: image[0].height,
        alt: image[0].altText || title,
      }
    : undefined;

  return {
    title,
    description: striptags(description),
    openGraph: {
      images: featuredImage || previousImages,
    },
  };
}

export async function generateStaticParams({ params }: LocaleProps) {
  const { locale } = await params;
  return getEntriesByLocale(locale);
}

const UriSegmentsLayout: FC<PropsWithChildren<UriSegmentProps>> = ({
  children,
}) => {
  return <>{children}</>;
};

export default UriSegmentsLayout;
