import { NextRequest, NextResponse } from "next/server";
import { redirect, RedirectType } from "next/navigation";
import { env } from "@/env";
import {
  graphql,
  type PagePreviewQuery,
  type PagePreviewQueryVariables,
} from "@/gql";
import { fallbackLng } from "@/lib/i18n/settings";
import queryAPI from "@/lib/api/client/query";
import { getLocaleString, getSiteFromLocale } from "@/lib/i18n/site";
import previewSession from "@/lib/sessions/preview";
import { addLocaleUriSegment } from "@/lib/i18n";

const PREVIEW_SECRET_TOKEN = env.CRAFT_SECRET_TOKEN;
const CRAFT_HOMEPAGE_URI = "__home__";

const Query = graphql<PagePreviewQuery, PagePreviewQueryVariables>(`
  query PagePreviewQuery($site: [String], $uri: [String]) {
    entry(site: $site, uri: $uri) {
      __typename
      uri
      title
    }
  }
`);

function isCraftPreview(params: URLSearchParams): boolean {
  return (
    Boolean(params.get("x-craft-preview")) ||
    Boolean(params.get("x-craft-live-preview"))
  );
}

export async function GET(request: NextRequest): Promise<NextResponse | void> {
  const { searchParams } = request.nextUrl;
  const secret = searchParams.get("secret");
  const previewToken = searchParams.get("token") || undefined;
  const site = getSiteFromLocale(
    (searchParams.get("site") || fallbackLng).toLowerCase()
  );
  const locale = getLocaleString(site);
  const uri = searchParams.get("uri");

  if (!isCraftPreview(searchParams)) {
    return new NextResponse("Invalid client", { status: 401 });
  }

  if (!PREVIEW_SECRET_TOKEN || secret !== PREVIEW_SECRET_TOKEN) {
    return new NextResponse("Invalid token", { status: 401 });
  }

  if (!uri) {
    return new NextResponse("URI missing", { status: 422 });
  }

  const { data } = await queryAPI({
    query: Query,
    variables: {
      site: [site],
      uri: [uri],
    },
    previewToken,
    fetchOptions: { cache: "no-store" },
  });

  if (!data?.entry?.uri) {
    return new NextResponse("Invalid uri", { status: 422 });
  }

  await previewSession().start({ previewToken });

  const segments: Array<string> = [];

  if (data.entry.uri !== CRAFT_HOMEPAGE_URI) {
    segments.push(data.entry.uri);
  }

  const { pathname } = new URL(
    addLocaleUriSegment(locale, segments.join("/")),
    env.NEXT_PUBLIC_BASE_URL
  );

  redirect(`${pathname}?${Date.now()}`, RedirectType.replace);
}
