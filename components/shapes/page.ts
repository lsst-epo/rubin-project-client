import type { Image } from "./image";

export interface ContentBlockData {
  id: string;
  typeHandle: string;
  text?: string;
  title?: string;
  [key: string]: unknown;
}

export interface PageData {
  id: string;
  __typename?: string;
  title: string;
  uri?: string;
  sectionHandle?: string;
  typeHandle?: string;
  description?: string | null;
  text?: string | null;
  heroImage?: Image[];
  image?: Image[];
  contentBlocks?: ContentBlockData[];
  linkTo?: {
    url?: string;
  } | null;
}

export default PageData;
