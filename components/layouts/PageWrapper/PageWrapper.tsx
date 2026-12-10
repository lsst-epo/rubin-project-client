import { FunctionComponent, PropsWithChildren } from "react";
import Center from "@rubin-epo/epo-react-lib/Center";
import { GlobalDataProvider, type GlobalData } from "@/contexts/GlobalData";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import { fallbackLng } from "@/lib/i18n/settings";
import styles from "./styles.module.css";

export interface PageWrapperProps {
  locale?: string;
  globalData?: Partial<GlobalData>;
}

const PageWrapper: FunctionComponent<PropsWithChildren<PageWrapperProps>> = ({
  locale = fallbackLng,
  globalData,
  children,
}) => {
  return (
    <GlobalDataProvider data={globalData}>
      <Center maxWidth="2000px" className={styles.wrapper}>
        <Header
          locale={locale}
          navItems={globalData?.headerNavItems}
          logoSrc={globalData?.siteInfo?.logoLarge?.url}
          logoAlt={globalData?.siteInfo?.siteTitle}
        />
        <main id="page-content" className={styles.main}>
          {children}
        </main>
        <Footer data={globalData?.footer} />
      </Center>
    </GlobalDataProvider>
  );
};

PageWrapper.displayName = "Layout.PageWrapper";

export default PageWrapper;
