# Rubin Next.js Starter

Next.js v16 starter frontend intended to be used with Craft CMS and consistent Vera C. Rubin Observatory branding.

## Core Stack

- **Next.js v16** (App Router + Turbopack)
- **React v19** & **TypeScript v7**
- **CSS Modules** alongside components + `styles/global.css` with Rubin Visual Identity tokens
- **@rubin-epo/epo-react-lib** & **@rubin-epo/epo-widget-lib**
- **i18next** + **next-intl** for root `[locale]` and client/server localization (`en`, `es`)
- **urql** (`lib/api/client/browser.ts` & `lib/api/client/query.ts`) for client/RSC GraphQL queries and **graphql-request** (`lib/fetch.ts`) for server-side Craft GraphQL fetches
- **Storybook v10** (`@storybook/nextjs-vite`) with colocated `*.stories.tsx` for every component
- **ESLint v10** (flat config in `eslint.config.js` mirroring `common-tools/.eslint.js`) & **Stylelint v16**

## Local Development

1. Copy `.env.local.sample` to `.env` and configure your Craft CMS GraphQL endpoint if running locally (`NEXT_PUBLIC_API_URL=http://localhost:8080/api`). Built-in Rubin Observatory fallback data allows the starter to build and render even before a local Craft CMS instance is connected.
2. Install dependencies with Yarn Classic (`v1.22.22`):
   ```bash
   yarn install
   ```
3. Start the Next.js development server:
   ```bash
   yarn dev
   ```
4. Start Storybook v10:
   ```bash
   yarn storybook
   ```

## Architecture

### App Router (`/app`)

- `app/[locale]/layout.tsx` — Root locale layout providing `I18NextClientProvider`, `Suspense`, `AuthenticationProvider`, `UrqlProvider`, and `PageWrapper` (Header, main content area, and Footer).
- `app/[locale]/page.tsx` — Homepage route rendering `StructuredData` and `HomePageTemplate`.
- `app/[locale]/[...uriSegments]/layout.tsx` & `page.tsx` — Catch-all dynamic route for Craft CMS entry hierarchy with `sectionMap` and `PageTemplate`.
- `app/api/auth/route.ts` — Stubbed authentication route backed by `urql`.
- `app/api/revalidate/route.ts` — On-demand Craft CMS revalidation endpoint.
- `app/api/preview/route.ts` — Craft CMS live preview handler.

### Atomic Component Design (`/components`)

- `components/atomic/` — Low-level semantic HTML components (`Banner`, `BrandLogo`, `Breadcrumbs`, `PageHeader`, `RichText`, `StructuredData`, `Tile`, `Translate`).
- `components/molecules/` — Composite UI units (`ContentBlockFactory`, `FooterLinks`, `LanguageSelect`, `NavButtons`, `SocialLinks`, `TextContentBlock`).
- `components/layouts/` — Recurring page chrome (`Header`, `Footer`, `Navigation`, `PageWrapper`).
- `components/templates/` — Page templates with minimal semantic HTML (`HomePageTemplate`, `PageTemplate`, `ErrorPageTemplate`).
