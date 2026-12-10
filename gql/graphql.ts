export interface PagePreviewQuery {
  entry?: {
    __typename?: string;
    uri?: string | null;
    title?: string | null;
  } | null;
}

export interface PagePreviewQueryVariables {
  site?: string[] | null;
  uri?: string[] | null;
}
