import type { Category, Image, RootPage } from "@/components/shapes";
import { env } from "@/env";

export const CRAFT_HOMEPAGE_URI = "__home__";

export const getCategoryObject = (categories: Category[], id: number) => {
  return categories.find((c) => c.id === id.toString());
};

export const getCategoryId = (categories: Category[], slug: string) => {
  return categories.reduce((a, b) => (b.slug === slug ? a + b.id : a), "");
};

export const getCategoryGroup = (categories: Category[], group: string) => {
  return categories.filter((c) => c.groupHandle === group);
};

export const makeBreadcrumbs = (uri: string) => {
  return uri
    .split("/")
    .filter(Boolean)
    .map((crumb, i, arr) => {
      const title = crumb
        .replace(/-/g, " ")
        .replace(/(^|\s)\S/g, (t) => t.toUpperCase());
      return {
        id: `${i}`,
        uri: arr.slice(0, i + 1).join("/"),
        title,
      };
    });
};

export const makeCustomBreadcrumbs = (
  rootPages: RootPage[],
  rootPageString: string
) => {
  const customBreadcrumbs = rootPages
    .filter((p) => p.header.includes(rootPageString))
    .map((p) => p.pageEntry);
  return customBreadcrumbs.flat(1);
};

export const hasImage = (imageArray?: Image[]) =>
  Boolean(imageArray && imageArray.length >= 1 && imageArray[0]?.url);

export function isAbsoluteUrl(url: string) {
  return /^https?:\/\//i.test(url);
}

export function isInternalUrl(url: string) {
  if (!isAbsoluteUrl(url)) return true;
  try {
    return new URL(url).origin === new URL(env.NEXT_PUBLIC_BASE_URL).origin;
  } catch {
    return false;
  }
}

export function striptags(value?: string | null): string {
  if (!value) return "";
  return value.replace(/<[^>]*>/g, "").trim();
}

export const isCraftPreview = (params: URLSearchParams) =>
  Boolean(params.get("x-craft-preview") || params.get("x-craft-live-preview"));

export const isCraftHome = (uri: string) => uri === CRAFT_HOMEPAGE_URI;
