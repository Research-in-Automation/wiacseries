# Imperial Wushu Open

Static one-page Wushu tournament site built with `11ty`.

## Scripts
- `pnpm dev` runs the local 11ty server
- `pnpm build` creates the static output in `_site`
- `pnpm start` runs the local 11ty server

## Content Editing
- Global metadata and navigation: `src/_data/site.json`
- Locale labels: `src/_data/locales/en.json` and `src/_data/locales/id.json`
- Homepage content blocks: `src/_data/homepage.json`

## Templates
- Base layout: `src/_includes/layouts/base.njk`
- Homepage entry: `src/index.njk`
- Section partials: `src/_includes/components/`

## Styling
- Global tokens and typography: `src/assets/styles/global.css`
- Section and component styling: `src/assets/styles/components.css`
