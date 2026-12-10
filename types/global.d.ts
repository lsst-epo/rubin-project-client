export interface LocaleParams {
  locale: string;
}

export interface UriSegmentParams extends LocaleParams {
  uriSegments: string[];
}

export interface LocaleProps {
  params: Promise<LocaleParams> | LocaleParams;
}

export interface UriSegmentProps {
  params: Promise<UriSegmentParams> | UriSegmentParams;
}

export type SearchParamsRecord = Record<string, string | string[] | undefined>;

export type WithSearchParams<T> = T & {
  searchParams?: Promise<SearchParamsRecord> | SearchParamsRecord;
};
