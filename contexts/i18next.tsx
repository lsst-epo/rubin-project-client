"use client";

import { FunctionComponent, PropsWithChildren, useLayoutEffect } from "react";
import { NextIntlClientProvider } from "next-intl";
import { I18nextProvider } from "react-i18next";
import useClientTranslation from "@/lib/i18n/client";
import { fallbackLng } from "@/lib/i18n/settings";

const I18NextClientProvider: FunctionComponent<
  PropsWithChildren<{ locale?: string }>
> = ({ locale = fallbackLng, children }) => {
  const { i18n } = useClientTranslation(locale);

  useLayoutEffect(() => {
    if (i18n.resolvedLanguage !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [i18n, locale]);

  return (
    <NextIntlClientProvider locale={locale} messages={{}}>
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    </NextIntlClientProvider>
  );
};

I18NextClientProvider.displayName = "i18next.Provider";

export { useClientTranslation };
export default I18NextClientProvider;
