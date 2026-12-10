import type { Image } from "./image";

export interface SiteInfo {
  language: string;
  name?: string;
  handle?: string;
  siteTitle: string;
  siteDescription: string;
  siteImage: Image[];
  logoLarge?: Image;
  logoSmall?: Image;
}

export interface FooterData {
  colophon: string;
  supportersLogo: Image;
  supportersLogosAlt: string;
  links: Array<{
    id: string;
    title: string;
    href: string;
    external?: boolean;
  }>;
}

export default SiteInfo;
