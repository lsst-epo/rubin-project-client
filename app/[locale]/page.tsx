import { FunctionComponent } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getHomepage } from "@/lib/api/homepage";
import { getOrganizationData } from "@/lib/api/globals";
import StructuredData from "@/components/atomic/StructuredData";
import HomePageTemplate from "@/components/templates/HomePage";
import type { LocaleProps } from "@/types/global";

const RootPage: FunctionComponent<LocaleProps> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const [data, organization] = await Promise.all([
    getHomepage(locale),
    getOrganizationData(),
  ]);

  if (!data || data.__typename !== "homepage_homepage_Entry" || !data.id) {
    notFound();
  }

  return (
    <>
      <StructuredData jsonLd={organization} />
      <HomePageTemplate data={data} locale={locale} />
    </>
  );
};

export default RootPage;
