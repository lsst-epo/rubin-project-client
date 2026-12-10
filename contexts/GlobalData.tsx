"use client";

import { createContext, FunctionComponent, ReactNode } from "react";
import type {
  Category,
  FooterData,
  InternalLinkWithChildren,
  LocaleInfo,
  RootPage,
  SiteInfo,
} from "@/components/shapes";
import {
  DEFAULT_FOOTER_DATA,
  DEFAULT_HEADER_NAV_ITEMS,
  getDefaultSiteInfo,
} from "@/lib/api/defaults";

export interface GlobalData {
  categories: Category[];
  headerNavItems: InternalLinkWithChildren[];
  localeInfo: LocaleInfo;
  rootPages: RootPage[];
  siteInfo: SiteInfo;
  footer: FooterData;
}

interface GlobalDataProviderProps {
  data?: Partial<GlobalData>;
  children: ReactNode;
}

const defaultGlobalData: GlobalData = {
  categories: [],
  headerNavItems: DEFAULT_HEADER_NAV_ITEMS.en,
  localeInfo: {
    locale: "en",
    language: "en",
    localized: [
      { uri: "__home__", language: "en" },
      { uri: "__home__", language: "es" },
    ],
  },
  rootPages: [],
  siteInfo: getDefaultSiteInfo("en"),
  footer: DEFAULT_FOOTER_DATA,
};

const GlobalDataContext = createContext<GlobalData>(defaultGlobalData);

export const GlobalDataProvider: FunctionComponent<GlobalDataProviderProps> = ({
  data,
  children,
}) => {
  const merged: GlobalData = {
    ...defaultGlobalData,
    ...data,
  };

  return (
    <GlobalDataContext.Provider value={merged}>
      {children}
    </GlobalDataContext.Provider>
  );
};

GlobalDataProvider.displayName = "GlobalData.Provider";

export default GlobalDataContext;
