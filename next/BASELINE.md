# Baseline for the Hugo to Next.js migration

Recorded 2026-12-31 from a Hugo build of branch `feat/nextjs-migration` and from the live site https://natalieolivo.tech. The content matches `origin/main` 96f1647, but the local `themes/nomad-tech` submodule has uncommitted edits (menu strings and the 404 h1 color), so the local build is not a pure `origin/main` build. The screenshots come from the live site and are not affected. Every URL below must still resolve after the migration, with a trailing slash, except the ones marked REMOVED.

## Decision: sample posts are being removed

The 12 dated July and August 2024 sample posts (everything in `content/posts/` except the draft stub `first.md`) are being removed on a separate branch, `chore/remove-sample-posts`. Those 12 posts, and the `/posts/`, `/categories/` and `/tags/` pages built from them (including their feeds, aliases and paginator pages), are NOT to be rebuilt in Next.js. Rows and sections below marked REMOVED are kept only as a record of the old site. Do not recreate them, and do not count them when comparing `out/` against this list. The baseline screenshots stay, including the post one.

## Notes for later rounds

- With JavaScript off, below 62em there is no navigation: the mobile list sits in a Collapse that needs JS. Hugo's burger needed JS too, so this is parity and was left as is.

Build used: `hugo --gc --minify -d <scratch dir>` with Hugo v0.161.1 extended. It reports 100 pages, 2 aliases, 1 paginator page and one existing warning (`.Site.LanguageCode` deprecated, from the theme). The scratch build holds 103 HTML and XML files.

## Screenshots

`next/baseline/` holds full page screenshots of the live site, named `<page>-<desktop|mobile>-<dark|light>.png`. Desktop is 1440 px wide, mobile is 390 px wide, and light or dark is set with the browser color scheme preference (no saved choice). Pages: home (`/`), `/apps/`, `/about/`, a post (`/posts/react-hooks-guide/`) and a missing page (`/this-page-does-not-exist/`, which serves the 404 page with HTTP 404). Taken with Playwright driving Google Chrome.

## Layout types

| Code | Template | Notes |
|---|---|---|
| HOME | `layouts/index.html` | Hero with headline, summary and two buttons (both link to `/about/`). Body class `home`. |
| PLACEHOLDER | `layouts/_default/placeholder.html` | Terminal window with the page title and "Coming soon." Body class `placeholder`. |
| APPS | `layouts/_default/apps.html` | Terminal window, intro, one block per app from the `apps` front matter in `content/apps/_index.md`. |
| POSTLIST | theme `_default/list.html` | Posts list, 6 per page (`pagerSize = 6`). |
| POST | theme `_default/single.html` | Single post from `content/posts/`. |
| TERMS | `layouts/_default/terms.html` or `layouts/categories/list.html` | List of all terms with post counts. |
| TERM | `layouts/_default/taxonomy.html` or theme `term.html` | Posts under one term. |
| SOCIAL | theme default page | See the clash note below. |
| 404 | `layouts/404.html` | Terminal window titled `404.md`, file listing, two buttons. |
| RSS | Hugo default RSS | One feed per section, taxonomy and term. |

## Pages

| URL | Layout | Notes |
|---|---|---|
| `/` | HOME | Also in sitemap. RSS at `/index.xml`. |
| `/about/` | PLACEHOLDER | Menu item. |
| `/apps/` | APPS | Menu item. Three apps from front matter. RSS at `/apps/index.xml`. |
| `/apps/title-generator/` | PLACEHOLDER | Placeholder deep dive. Linked from `/apps/`. |
| `/apps/nyt-funnels/` | PLACEHOLDER | Placeholder deep dive. |
| `/apps/edu-ai-hub/` | PLACEHOLDER | Placeholder deep dive. |
| `/my-strategy/` | PLACEHOLDER | Menu item. |
| `/writing/` | PLACEHOLDER | Menu item. |
| `/resume/` | PLACEHOLDER | Menu item. Source file is `content/cv.md` with `slug: resume`. |
| `/contact/` | PLACEHOLDER | Menu item. |
| `/social/` | SOCIAL | Source clash, see below. RSS at `/social/index.xml`. |
| `/posts/` | POSTLIST | REMOVED, do not rebuild. Page 1 of 2. RSS at `/posts/index.xml`. |
| `/posts/page/2/` | POSTLIST | REMOVED, do not rebuild. Page 2. Not in the sitemap and not an alias. |
| `/posts/page/1/` | Alias | REMOVED, do not rebuild. Hugo alias, a meta refresh to `/posts/`. Not in the sitemap. |
| `/404.html` | 404 | Served by Cloudflare Pages for unknown URLs. |

Menu items, in order (from `hugo.toml`): About `/about/`, Apps `/apps/`, My Strategy `/my-strategy/`, Writing `/writing/`, Resume `/resume/`, Contact `/contact/`.

### Known issues to carry over, not fix

- `/social/`: `content/social.md` (English, "Social Media") and `content/social/_index.md` (Chinese, "社交媒体") both claim `/social/`. Hugo picks one of them, and not always the same one: the Chinese page won in 5 of 6 local builds and the English page won once (the build also dropped `/social/index.xml` that time). The live page is the Chinese one, and the 404 page links to `/social/`. It is not in the menu. Decide later whether to keep the Chinese page, the English one, or drop it.
- The three `/apps/*` deep-dive pages are placeholders ("Coming soon.") that `/apps/` links to.
- `content/posts/first.md` is a draft and is not built.
- The posts, categories and tags are sample content from the theme (Bali, coworking, Hugo, and so on) and look unrelated to the current site topic. The user has decided to remove them, see the decision at the top.

## Posts (12) - REMOVED, do not rebuild

All POST layout, all in the sitemap.


- `/posts/css-grid-flexbox/`
- `/posts/docker-development-workflow/`
- `/posts/example-post/`
- `/posts/hugo-theme-development/`
- `/posts/javascript-async-patterns/`
- `/posts/nomad-budget-breakdown/`
- `/posts/nomad-life-bali/`
- `/posts/nomad-visa-guide/`
- `/posts/react-hooks-guide/`
- `/posts/remote-work-tools-2024/`
- `/posts/thailand-coworking-spaces/`
- `/posts/typescript-best-practices/`

## Categories - REMOVED, do not rebuild

`/categories/` (TERMS, RSS at `/categories/index.xml`) and one TERM page per category, each with an RSS feed at `<url>index.xml`. `/categories/page/1/` is a Hugo alias (meta refresh to `/categories/`), not in the sitemap.

- `/categories/hugo/`
- `/categories/lifestyle/`
- `/categories/nomad/`
- `/categories/tech/`
- `/categories/themes/`
- `/categories/tutorial/`

## Tags - REMOVED, do not rebuild

`/tags/` (TERMS, RSS at `/tags/index.xml`) and one TERM page per tag (27), each with an RSS feed at `<url>index.xml`.

- `/tags/async/`
- `/tags/bali/`
- `/tags/best-practices/`
- `/tags/budget/`
- `/tags/coworking/`
- `/tags/css/`
- `/tags/development/`
- `/tags/docker/`
- `/tags/finance/`
- `/tags/frontend/`
- `/tags/hooks/`
- `/tags/hugo/`
- `/tags/javascript/`
- `/tags/layout/`
- `/tags/planning/`
- `/tags/productivity/`
- `/tags/promises/`
- `/tags/react/`
- `/tags/remote-work/`
- `/tags/static-sites/`
- `/tags/thailand/`
- `/tags/tools/`
- `/tags/travel/`
- `/tags/typescript/`
- `/tags/visa/`
- `/tags/web-development/`
- `/tags/workflow/`

## Feeds and machine files

| URL | Notes |
|---|---|
| `/index.xml` | Site RSS. Keep it for existing subscribers. |
| `/sitemap.xml` | 59 URLs. Excludes the two aliases, the 404 and the RSS files. |
| `/posts/index.xml`, `/apps/index.xml`, `/social/index.xml`, `/categories/index.xml`, `/tags/index.xml` | Section and taxonomy feeds. The posts, categories and tags ones are REMOVED, do not rebuild. |
| `/categories/<term>/index.xml`, `/tags/<term>/index.xml` | One per term, listed above. REMOVED, do not rebuild. |
| `/robots.txt` | Not produced by Hugo. The live one (HTTP 200) is served by Cloudflare and carries its content-signals text. Do not add one without deciding this. |

Other live behavior worth keeping: page `<title>` is `<Page> | Natalie Olivo - AI Technologist, Teacher, Composer`, the home title is the site title, Open Graph and Twitter card tags are emitted by the theme `seo.html` partial, and Google Analytics (`G-2310RJEC91`) loads in production only.

## Total

59 sitemap URLs + `/posts/page/2/` (not in the sitemap) + 2 aliases + the 404 + 1 sitemap + the RSS files. This is the old site; after the removal only the non-REMOVED rows apply. Compare the Next.js `out/` against this list at the end of the migration.
