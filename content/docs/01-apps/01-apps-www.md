---
title: apps/www
description: Details about the Next.js application workspace, including structure and available scripts.
---
# apps/www

`apps/www` is the Next.js app workspace named `telva-www`.

## Purpose

- Hosts the main web experience
- Integrates the `telva` editor package into pages and routes
- Provides multiplayer and app-specific glue code

## Main folders

- `pages/` — route entry points and API routes
- `components/` — app-level React components
- `hooks/` — integration hooks (state, assets, multiplayer)
- `styles/` — app styling
- `utils/` — utility functions
- `public/` — static assets and PWA artifacts

## Scripts

From this workspace:

```bash
yarn dev
yarn build
yarn start
yarn lint
```
