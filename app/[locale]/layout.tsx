import "@rubin-epo/epo-react-lib/styles.css";
import "@/styles/global.css";
import { FunctionComponent, PropsWithChildren, Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import StyledComponentsRegistry from "@rubin-epo/epo-react-lib/StyledComponentsRegistry";
import { env } from "@/env";
import { getGlobalData } from "@/lib/api/globals";
import { routing } from "@/lib/i18n/routing";
import { languages } from "@/lib/i18n/settings";
import sourceSans from "@/lib/fonts";
import I18NextClientProvider from "@/contexts/i18next";
import { AuthenticationProvider } from "@/contexts/Authentication";
import { UrqlProvider } from "@/contexts/UrqlProvider";
import PageWrapper from "@/components/layouts/PageWrapper";
import type { LocaleProps } from "@/types/global";

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const { siteInfo: metadata } = await getGlobalData(locale);
  const { siteTitle, siteDescription, siteImage, language } = metadata;
  const primaryImage = siteImage[0];

  return {
    metadataBase: new URL(env.NEXT_PUBLIC_BASE_URL),
    title: {
      default: siteTitle,
      template: `%s | ${siteTitle}`,
    },
    description: siteDescription,
    manifest: "/site.webmanifest",
    alternates: { canonical: "./" },
    openGraph: {
      locale: language,
      images: primaryImage
        ? [
            {
              url: primaryImage.url,
              width: primaryImage.width,
              height: primaryImage.height,
              alt: primaryImage.altText || siteTitle,
            },
          ]
        : [],
    },
    icons: {
      icon: [
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    robots: {
      googleBot: {
        "max-image-preview": "large",
      },
    },
  };
}

export const generateStaticParams = () => {
  return languages.map((locale) => {
    return { locale };
  });
};

const LocaleLayout: FunctionComponent<PropsWithChildren<LocaleProps>> = async ({
  params,
  children,
}) => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const globalData = await getGlobalData(locale);

  return (
    <html lang={locale}>
      <head />
      <body className={sourceSans.variable}>
        <I18NextClientProvider locale={locale}>
          <Suspense>
            <AuthenticationProvider>
              <UrqlProvider>
                <StyledComponentsRegistry>
                  <PageWrapper locale={locale} globalData={globalData}>
                    {children}
                  </PageWrapper>
                </StyledComponentsRegistry>
              </UrqlProvider>
            </AuthenticationProvider>
          </Suspense>
        </I18NextClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
