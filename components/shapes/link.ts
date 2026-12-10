export interface InternalLink {
  id: string;
  title: string;
  uri: string;
}

export interface InternalLinkWithChildren extends InternalLink {
  children?: InternalLinkWithChildren[];
}

export interface MixedLinkData {
  url?: string;
  title?: string | null;
  text?: string | null;
  customText?: string | null;
  type?: string;
  element?: {
    id?: string;
    uri?: string;
    title?: string;
  } | null;
}

export default InternalLink;
