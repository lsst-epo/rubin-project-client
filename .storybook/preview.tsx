import "@rubin-epo/epo-react-lib/styles.css";
import "../styles/global.css";
import type { Preview } from "@storybook/react";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18next";

const preview: Preview = {
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
  tags: ["autodocs"],
  initialGlobals: {
    locale: "en",
    locales: {
      en: "English",
      es: "Español",
    },
  },
  decorators: [
    (Story) => (
      <I18nextProvider i18n={i18n}>
        <Story />
      </I18nextProvider>
    ),
  ],
};

export default preview;
