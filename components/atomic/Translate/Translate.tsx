"use client";

import { FunctionComponent, ReactElement, ReactNode } from "react";
import { Trans, useTranslation } from "react-i18next";

export interface TranslateProps {
  children?: ReactNode;
  components?: Record<string, ReactElement> | readonly ReactElement[];
  i18nKey?: string;
  translate?: string;
  values?: Record<string, unknown>;
}

const Translate: FunctionComponent<TranslateProps> = ({
  children,
  components,
  i18nKey,
  translate,
  values,
}) => {
  const { t } = useTranslation();

  if (i18nKey) {
    return (
      <Trans i18nKey={i18nKey} components={components} values={values}>
        {children}
      </Trans>
    );
  }

  if (translate) {
    return <>{t(translate, { ...values })}</>;
  }

  return null;
};

Translate.displayName = "Atomic.Translate";

export default Translate;
