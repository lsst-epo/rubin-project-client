import type {
  FooterData,
  InternalLinkWithChildren,
  PageData,
  SiteInfo,
} from "@/components/shapes";

/**
 * This data should be swapped out with the response from your Craft GQL API endpoint
 */
export const DEFAULT_HEADER_NAV_ITEMS: Record<
  string,
  InternalLinkWithChildren[]
> = {
  en: [
    {
      id: "1",
      title: "Header Link 1",
      uri: "#",
      children: [
        {
          id: "2",
          title: "Child link 1",
          uri: "page",
          children: [],
        },
        {
          id: "3",
          title: "Child link 2",
          uri: "page#",
          children: [],
        },
        {
          id: "4",
          title: "Child link 3",
          uri: "page",
          children: [],
        },
      ],
    },
    {
      id: "5",
      title: "Header Link 2",
      uri: "#",
      children: [
        {
          id: "6",
          title: "Child link 1",
          uri: "page",
          children: [],
        },
        {
          id: "7",
          title: "Child link 2",
          uri: "page",
          children: [],
        },
        {
          id: "8",
          title: "Child link 3",
          uri: "page",
          children: [],
        },
      ],
    },
    {
      id: "9",
      title: "Header Link 3",
      uri: "#",
      children: [
        {
          id: "10",
          title: "Child link 1",
          uri: "page",
          children: [],
        },
        {
          id: "11",
          title: "Child link 2",
          uri: "page",
          children: [],
        },
        {
          id: "12",
          title: "Child link 3",
          uri: "page",
          children: [],
        },
      ],
    },
  ],
  es: [
    {
      id: "1",
      title: "Enlace de encabezado 1",
      uri: "#",
      children: [
        {
          id: "2",
          title: "Enlace hijo 1",
          uri: "page",
          children: [],
        },
        {
          id: "3",
          title: "Enlace hijo 2",
          uri: "page#",
          children: [],
        },
        {
          id: "4",
          title: "Enlace hijo 3",
          uri: "page",
          children: [],
        },
      ],
    },
    {
      id: "5",
      title: "Enlace de encabezado 2",
      uri: "#",
      children: [
        {
          id: "6",
          title: "Enlace hijo 1",
          uri: "page",
          children: [],
        },
        {
          id: "7",
          title: "Enlace hijo 2",
          uri: "page",
          children: [],
        },
        {
          id: "8",
          title: "Enlace hijo 3",
          uri: "page",
          children: [],
        },
      ],
    },
    {
      id: "9",
      title: "Enlace de encabezado 3",
      uri: "#",
      children: [
        {
          id: "10",
          title: "Enlace hijo 1",
          uri: "page",
          children: [],
        },
        {
          id: "11",
          title: "Enlace hijo 2",
          uri: "page",
          children: [],
        },
        {
          id: "12",
          title: "Enlace hijo 3",
          uri: "page",
          children: [],
        },
      ],
    },
  ],
};

export const DEFAULT_COLOPHON_HTML = `<p>The U.S. National Science Foundation (<a href="https://www.nsf.gov/" target="_blank" rel="noreferrer noopener">NSF</a>) and the U.S. Department of Energy (<a href="https://www.energy.gov/" target="_blank" rel="noreferrer noopener">DOE</a>) Office of Science will support Rubin Observatory in its operations phase to carry out the Legacy Survey of Space and Time. They will also provide support for scientific research with the data. During operations, NSF funding is managed by the Association of Universities for Research in Astronomy (<a href="https://www.aura-astronomy.org/" target="_blank" rel="noreferrer noopener">AURA</a>) under a cooperative agreement with NSF, and DOE funding is managed by SLAC National Accelerator Laboratory (<a href="https://www6.slac.stanford.edu/" target="_blank" rel="noreferrer noopener">SLAC</a>), under contract by DOE. Rubin Observatory is operated by <a href="https://noirlab.edu/public/" target="_blank" rel="noreferrer noopener">NSF NOIRLab</a> and SLAC.</p><p>NSF is an independent federal agency created by Congress in 1950 to promote the progress of science. NSF supports basic research and people to create knowledge that transforms the future.</p><p>The DOE Office of Science is the single largest supporter of basic research in the physical sciences in the United States and is working to address some of the most pressing challenges of our time.</p>`;

export const DEFAULT_FOOTER_DATA: FooterData = {
  colophon: DEFAULT_COLOPHON_HTML,
  supportersLogo: {
    url: "/images/rubin-nsf-doe-row.png",
    width: 1000,
    height: 117,
    altText: "Funding agency logos",
  },
  supportersLogosAlt: "Funding agency logos",
  links: [
    {
      id: "link1",
      title: "Footer Link 1",
      href: "#",
      external: true,
    },
    {
      id: "link2",
      title: "Footer Link 2",
      href: "#",
    },
    {
      id: "link3",
      title: "Footer Link 3",
      href: "#",
      external: true,
    },
  ],
};

export function getDefaultSiteInfo(locale: string = "en"): SiteInfo {
  return {
    language: locale,
    name: "Vera C. Rubin Observatory",
    handle: "siteInfo",
    siteTitle:
      locale === "es"
        ? "Observatorio Vera C. Rubin"
        : "Vera C. Rubin Observatory",
    siteDescription:
      locale === "es"
        ? "El Observatorio Vera C. Rubin de NSF–DOE está capturando el cosmos con un detalle exquisito."
        : "NSF–DOE Vera C. Rubin Observatory is capturing the cosmos in exquisite detail.",
    siteImage: [
      {
        url: "/images/rubin-nsf-doe-triad.png",
        width: 1049,
        height: 416,
        altText: "NSF–DOE Vera C. Rubin Observatory",
      },
    ],
    logoLarge: {
      url: "/images/rubin-nsf-doe-row.png",
      width: 1049,
      height: 416,
      altText: "NSF–DOE Vera C. Rubin Observatory",
    },
    logoSmall: {
      url: "/images/rubin-nsf-doe-triad.png",
      width: 1049,
      height: 416,
      altText: "NSF–DOE Vera C. Rubin Observatory",
    },
  };
}

export function getDefaultHomepageData(locale: string = "en"): PageData {
  if (locale === "es") {
    return {
      id: "1",
      __typename: "homepage_homepage_Entry",
      sectionHandle: "homepage",
      typeHandle: "homepage",
      uri: "__home__",
      title: "Capturando el cosmos",
      description:
        "Ubicado en la cima de una montaña en Chile, el Observatorio Vera C. Rubin de NSF–DOE está escaneando el cielo durante 10 años para crear un registro de lapso de tiempo del Universo.",
      contentBlocks: [
        {
          id: "home-block-1",
          typeHandle: "text",
          text: "<p>Ubicado en la cima de una montaña en Chile, el Observatorio Vera C. Rubin de NSF–DOE está <strong>capturando el cosmos</strong> con un detalle exquisito. Utilizando la cámara más grande jamás construida, Rubin escanea repetidamente el cielo durante 10 años para crear un registro de lapso de tiempo de ultra alta definición de nuestro Universo.</p>",
        },
      ],
    };
  }

  return {
    id: "1",
    __typename: "homepage_homepage_Entry",
    sectionHandle: "homepage",
    typeHandle: "homepage",
    uri: "__home__",
    title: "Capturing the Cosmos",
    description:
      "Located on a mountaintop in Chile, NSF–DOE Vera C. Rubin Observatory is capturing the cosmos in exquisite detail.",
    contentBlocks: [
      {
        id: "home-block-1",
        typeHandle: "text",
        text: "<p>Located on a mountaintop in Chile, NSF–DOE Vera C. Rubin Observatory is <strong>capturing the cosmos</strong> in exquisite detail. Using the largest camera ever built, Rubin is repeatedly scanning the sky for 10 years to create an ultra-wide, ultra-high-definition time-lapse record of our Universe.</p>",
      },
    ],
  };
}

export function getDefaultPageData(
  uri: string,
  locale: string = "en"
): PageData {
  const segments = uri.split("/").filter(Boolean);
  const slug = segments[segments.length - 1] || "page";
  const formattedTitle = slug
    .replace(/-/g, " ")
    .replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());

  return {
    id: `fallback-${uri}`,
    __typename: "pages_pages_Entry",
    sectionHandle: "pages",
    typeHandle: "pages",
    uri,
    title: formattedTitle,
    description:
      locale === "es"
        ? `Contenido de plantilla para ${formattedTitle} en el Observatorio Vera C. Rubin.`
        : `Starter template content for ${formattedTitle} at Vera C. Rubin Observatory.`,
    contentBlocks: [
      {
        id: `block-${slug}`,
        typeHandle: "text",
        text:
          locale === "es"
            ? `<p>Esta página (<code>/${uri}</code>) se genera mediante la ruta dinámica <code>/[locale]/[...uriSegments]</code> y está lista para conectarse a su esquema de Craft CMS.</p>`
            : `<p>This page (<code>/${uri}</code>) is rendered by the <code>/[locale]/[...uriSegments]</code> dynamic route and is ready to connect to your Craft CMS schema.</p>`,
      },
    ],
  };
}
