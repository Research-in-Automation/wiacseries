# Wushu Tournament 11ty Site Plan

## Summary
- Build a static, one-page Wushu tournament landing site in `11ty` for an empty workspace.
- The experience should feel ceremonial and premium rather than game-like, while still borrowing the inspiration site's strong hero, dramatic section sequencing, and showcase-style content rhythm.
- V1 will prioritize event discovery and on-page details. The implementation will be English-first in visible copy, but the content model and templates will be structured to support English and Bahasa Indonesia later without a rewrite.

## Current State Analysis
- Repository root at `/Users/mandaputra/Code/wushu` is empty.
- No existing frontend, content, build tooling, or `.trae/documents` directory is present.
- The provided inspiration site (`https://gametemplates-showcase.webflow.io/`) is a content-rich landing page with:
  - a cinematic hero,
  - stacked showcase sections,
  - repeating CTA moments,
  - media-driven cards,
  - update/news content,
  - and a clear long-scroll narrative structure.
- Because the user explicitly requested `https://www.11ty.dev/`, the implementation should use 11ty instead of the React/Vite defaults in the generic web skill guidance.

## Assumptions & Decisions
- Audience: fans, participants, coaches, and organizers looking for a polished event overview.
- Primary conversion: `View event details` via anchored navigation and repeated CTA buttons.
- Scope: one-page site for V1, not a multi-page portal.
- Visual direction: cultural prestige, with martial-arts ceremony, disciplined typography, dark-luxury contrast, and controlled gold/red accents instead of sci-fi neon.
- Content strategy: use polished fictional tournament content in a CMS-ready structure so real event data can replace it later.
- Localization strategy for V1: default to English UI copy, but keep text in locale dictionaries/data objects and avoid hardcoding strings directly in layout partials.
- Styling approach: handcrafted CSS with design tokens and component-level partials, not a utility framework, to keep the visual identity distinctive and lightweight for a static site.
- Image strategy: use real, intentional visuals. For generated website imagery, use the required `coresg-normal.trae.ai` text-to-image endpoint with concrete Wushu-themed prompts instead of placeholders.

## Proposed Changes

### 1. Create planning and implementation documents
- `.trae/documents/wushu-tournament-prd.md`
  - Product requirements for the one-page event site.
  - Defines target audience, page sections, CTA hierarchy, content requirements, and visual direction.
- `.trae/documents/wushu-tournament-technical-architecture.md`
  - Technical decisions for 11ty, content/data structure, asset handling, localization readiness, and deployment flow.
- Why:
  - The selected `web-dev` workflow requires product and technical docs before implementation.
  - These documents will serve as the source of truth before code is written.

### 2. Initialize the 11ty project for a static content-driven site
- `package.json`
  - Add 11ty scripts such as `dev`, `build`, and `start`/preview as appropriate.
- `.gitignore`
  - Ignore generated output and dependency directories.
- `eleventy.config.js`
  - Configure input/output directories, passthrough copy for assets, collections if needed later, and template engines.
- Why:
  - The repo is empty, so the executor needs to scaffold the project from scratch around 11ty rather than adapt an existing app.
- How:
  - Use a minimal 11ty setup with a `src/` input directory and `_site/` output directory.
  - Prefer Nunjucks for layouts/includes and Markdown/JSON/YAML data where helpful.

### 3. Set up a maintainable 11ty information architecture
- `src/index.njk`
  - Single page entry point that assembles all homepage sections.
- `src/_includes/layouts/base.njk`
  - Global HTML shell, metadata, locale wiring, font loading, and asset includes.
- `src/_includes/components/`
  - Reusable partials for hero, section headers, CTA banner, schedule cards, category cards, athlete/judge spotlights, sponsor strip, FAQ items, and footer.
- `src/_data/site.json`
  - Global site metadata, brand name, event date/location labels, navigation items, and SEO defaults.
- `src/_data/locales/en.json`
- `src/_data/locales/id.json`
  - Locale dictionaries so visible copy can later switch languages without rewriting templates.
- `src/_data/homepage.json`
  - Structured content for hero, stats, tournament divisions, schedule preview, featured participants, venue, sponsor CTA, FAQ, and final CTA.
- Why:
  - This keeps V1 one-page and simple while making content easy to replace or later connect to a CMS/export pipeline.

### 4. Build the long-scroll homepage around event storytelling
- `src/index.njk` and section partials should render this section order:
  1. Header with sticky anchor nav
  2. Hero with tournament title, date/location, prestige statement, and `View Event Details` CTA
  3. Event overview with manifesto-style copy and key stats
  4. Competition divisions / disciplines
  5. Schedule highlights
  6. Featured athletes, masters, or judges
  7. Venue and visitor information
  8. Latest updates teaser or announcement cards
  9. Sponsors / partnership strip
  10. FAQ
  11. Final CTA and footer
- Why:
  - This adapts the inspiration site's scroll rhythm to an event-story format that fits Wushu better than a game-product narrative.
- How:
  - Each section should be data-driven from `homepage.json` or locale files.
  - CTA buttons should scroll to the relevant anchors rather than depend on backend flows.

### 5. Create a premium martial-arts visual system
- `src/assets/styles/global.css`
  - Design tokens for colors, spacing, borders, shadows, and motion.
- `src/assets/styles/components.css`
  - Section-level styling for cards, nav, buttons, split layouts, and responsive stacking.
- `src/assets/styles/utilities.css` if needed
  - Minimal utility helpers only if repeated patterns justify them.
- Why:
  - The site needs a distinct ceremonial identity rather than a generic template look.
- How:
  - Use a dark lacquer / obsidian base, restrained red and antique-gold accents, strong serif-display plus refined sans pairing, and layered textures or gradients.
  - Use subtle motion: entrance fades, line reveals, hover elevation, and anchor-scroll polish without over-animating.
  - Keep accessibility intact with readable contrast, semantic sections, visible focus states, and reduced-motion fallbacks.

### 6. Add image and media assets in a non-placeholder way
- `src/assets/images/`
  - Store generated or curated hero and supporting visuals.
- Why:
  - The page quality depends heavily on strong imagery, and placeholders are explicitly disallowed.
- How:
  - Generate Wushu-specific visuals with the required image endpoint using prompts aligned to the ceremonial aesthetic.
  - Use responsive image markup where practical and keep asset weight controlled for static hosting.

### 7. Prepare the site for bilingual growth without shipping a complex i18n system
- Keep all text centralized in locale/data files.
- Use a locale key strategy in templates, even if V1 renders only English by default.
- Reserve structure for a future language switcher in header/footer, but do not implement a full toggle unless requested later.
- Why:
  - This satisfies the user's bilingual-ready requirement without expanding V1 scope into full translation UX.

### 8. Add basic quality gates and verification
- `README.md`
  - Explain project scripts, content editing points, and where locale/data files live.
- Optional test/lint files only if lightweight and justified by the chosen 11ty setup.
- Verification commands:
  - install dependencies
  - run local dev server
  - build static output
  - verify generated `_site/index.html`
- Manual acceptance checks:
  - navigation anchors work,
  - all CTA buttons lead to valid in-page sections,
  - layout remains polished on desktop and mobile widths,
  - no placeholder text or images remain,
  - English content is rendered from locale/data files rather than hardcoded template strings.

## Implementation Sequence
1. Create the PRD and technical architecture documents in `.trae/documents/`.
2. Scaffold the 11ty project and install dependencies.
3. Create the base layout, global data files, and locale dictionaries.
4. Implement homepage sections with reusable Nunjucks includes.
5. Add bespoke CSS styling, typography, and motion.
6. Add final event content and image assets.
7. Run build verification and perform a browser review for layout, anchor navigation, and responsiveness.

## Verification Steps
- Confirm Node/npm availability and install project dependencies.
- Run the 11ty dev server and inspect the homepage in a browser.
- Run the production build and confirm `_site/` is generated successfully.
- Check for console errors, missing assets, broken anchors, or malformed template output.
- Review desktop and mobile layouts manually.
- Confirm content is editable through data files and locale dictionaries without template rewrites.
