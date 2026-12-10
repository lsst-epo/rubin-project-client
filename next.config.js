import { fileURLToPath } from "url";
import { createJiti } from "jiti";
import createNextIntlPlugin from "next-intl/plugin";

const __filename = fileURLToPath(import.meta.url);
const jiti = createJiti(__filename);

await jiti.import("./env");

/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "storage.googleapis.com" },
      { protocol: "https", hostname: "rubin.canto.com" },
      { protocol: "https", hostname: "Rubin.canto.com" },
    ],
  },
  turbopack: {
    resolveAlias: {
      "@epo-locale-strings/*":
        "./node_modules/@rubin-epo/epo-react-lib/dist/localeStrings/*",
    },
  },
};

const withNextIntl = createNextIntlPlugin("./lib/i18n/request.ts");

export default withNextIntl(nextConfig);
