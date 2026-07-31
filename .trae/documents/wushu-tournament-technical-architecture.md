## 1. Architecture Design

```mermaid
flowchart TD
    A["Content Data"] --> B["11ty Build Layer"]
    C["Locale Dictionaries"] --> B
    D["Nunjucks Layouts and Components"] --> B
    E["CSS and Image Assets"] --> B
    B --> F["Static Output in _site"]
    F --> G["Static Hosting"]
```

## 2. Technology Description
- Frontend: `11ty` static site generator with `Nunjucks`, HTML, CSS, and JSON data files
- Initialization Tool: manual minimal Node project setup for 11ty
- Backend: None
- Database: None
- Content Strategy: structured JSON data and locale dictionaries, designed to later map into CMS-managed content

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| `/` | One-page Wushu tournament landing site |

## 4. Data Definitions
### 4.1 Global Site Data
- `src/_data/site.json`
  - Site metadata, brand name, SEO defaults, nav anchors, social labels, and default locale

### 4.2 Locale Dictionaries
- `src/_data/locales/en.json`
- `src/_data/locales/id.json`
  - Shared UI copy and labels for bilingual-ready structure

### 4.3 Homepage Content
- `src/_data/homepage.json`
  - Hero content
  - Summary stats
  - Discipline cards
  - Schedule highlights
  - Featured participants
  - Venue content
  - Update cards
  - Sponsor names
  - FAQ items
  - Final CTA

## 5. Template Structure
| File | Purpose |
|------|---------|
| `src/index.njk` | Homepage composition entry point |
| `src/_includes/layouts/base.njk` | Global shell, metadata, asset loading |
| `src/_includes/components/*.njk` | Section-level reusable partials |

## 6. Styling Architecture
- `src/assets/styles/global.css`
  - CSS variables, reset, typography, spacing, and shared shells
- `src/assets/styles/components.css`
  - Cards, hero, navigation, schedule, FAQ, CTA, footer
- Optional `src/assets/styles/utilities.css`
  - Small helper classes only when repetition justifies them

## 7. Asset Strategy
- Use passthrough copy for `src/assets`
- Use generated Wushu-specific images via the required text-to-image endpoint
- Keep hero and supporting images optimized for static hosting

## 8. Localization Strategy
- Render English by default in V1
- Centralize visible copy in locale dictionaries and content data
- Avoid hardcoded strings inside reusable templates where possible
- Keep structure ready for a future locale switcher without changing page architecture

## 9. Build and Verification
- Development: `npm run dev`
- Production build: `npm run build`
- Output directory: `_site`
- Acceptance checks:
  - build succeeds,
  - homepage renders without missing data,
  - anchor navigation works,
  - layout is responsive,
  - content remains editable through data files rather than direct template rewrites
