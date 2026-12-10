"server-only";

import { revalidatePath } from "next/cache";
import { languages } from "@/lib/i18n/settings";
import { getPathname } from "@/lib/i18n/navigation";
import { isDefaultLocale } from "@/lib/i18n";

const CRAFT_HOMEPAGE_URI = "__home__";

const revalidate = async (uri: string) => {
  const paths: Array<string> = [];

  console.info(
    "[CLIENT_REVALIDATE_STATUS] Inside of revalidate service: /lib/revalidation"
  );

  languages.forEach((locale) => {
    console.info(`[CLIENT_REVALIDATE_STATUS] Revalidating for: ${locale}`);
    const parts: Array<string> =
      uri === CRAFT_HOMEPAGE_URI ? [] : uri.split("/").filter(Boolean);

    const pathname = parts.length > 0 ? `/${parts.join("/")}` : "/";
    const path = getPathname({
      href: pathname,
      locale,
      forcePrefix: !isDefaultLocale(locale),
    });

    paths.push(path);
    revalidatePath(path);
  });

  return { paths };
};

export default revalidate;
