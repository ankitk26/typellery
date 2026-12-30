# Typellery

A fast, minimalist photo gallery powered by the [Unsplash](https://unsplash.com) API. Browse the latest photos or search the full library in a masonry grid, with URL-driven pagination and detail pages.

**Live:** https://typellery.antr.workers.dev

## Features

- **Masonry grid** — responsive 1/2/3-column layout built with pure CSS columns
- **Search** — full-text search across the Unsplash library
- **URL-driven state** — search query and page live in the URL, so results are shareable and back-button friendly
- **Detail pages** — full-resolution view with photographer info and image stats
- **Pagination** — renders only when there's more than one page

## Tech Stack

| Layer           | Choice                                                                 |
| --------------- | ---------------------------------------------------------------------- |
| Framework       | [React 19](https://react.dev) + TypeScript                             |
| Routing         | [TanStack Router](https://tanstack.com/router) (file-based, type-safe) |
| Data fetching   | [TanStack Query](https://tanstack.com/query)                           |
| HTTP client     | Native `fetch`                                                         |
| Styling         | [Tailwind CSS v4](https://tailwindcss.com)                             |
| Components      | [Base UI](https://base-ui.com) primitives (shadcn-style)               |
| Icons           | [Hugeicons](https://hugeicons.com)                                     |
| Typeface        | Oxanium (variable, self-hosted via Fontsource)                         |
| Toolchain       | [Vite+](https://viteplus.dev) (`vp dev` / `vp build`)                  |
| Package manager | [pnpm](https://pnpm.io) with a 24h minimum release age                 |
| Deployment      | Cloudflare Workers (static SPA) via [Void](https://void.cloud)         |

## Getting Started

Prerequisites: [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Create a `.env` file in the project root with your Unsplash access key (get one at [unsplash.com/developers](https://unsplash.com/developers)):

```sh
VITE_ACCESS_KEY=your_unsplash_access_key
```

## Scripts

| Command        | Description                         |
| -------------- | ----------------------------------- |
| `pnpm dev`     | Start the dev server                |
| `pnpm build`   | Type-check and build for production |
| `pnpm preview` | Preview the production build        |
| `pnpm fmt`     | Format the codebase                 |

Vite+ built-ins (`vp check`, `vp lint`, `vp test`) are also available; see the [Vite+ docs](https://viteplus.dev/guide/).

## Routes

| Path          | Description                                         |
| ------------- | --------------------------------------------------- |
| `/`           | Home — paginated masonry gallery with search        |
| `/images/:id` | Image detail — full image, photographer info, stats |

## Deployment

The app deploys as a static SPA to Cloudflare Workers. First-time setup links the project to your Cloudflare account, then redeploying is a single command:

```bash
pnpm exec void deploy --platform cloudflare
```

`void.config.ts` sets `appType: "spa"`, so client-side routes get the correct 200-fallback.
