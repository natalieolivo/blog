# Natalie Olivo

Design engineer building accessible AI design systems and mobile apps.
[natalieolivo.tech](https://natalieolivo.tech) · [LinkedIn](https://www.linkedin.com/in/natalieolivo/) · [nolivo1@gmail.com](mailto:nolivo1@gmail.com)

## Selected work

### Title Generator

- **Problem:** A product, post or ad needs several distinct headline options, and it helps to see which one is strongest.
- **Built:** A web app and an npm package. You enter a subject and get headline variants from Claude, each with an SEO ranking badge. The API key stays on the server, and the endpoint has input limits and per-IP rate limiting.
- **Result:** Live in production. The app has 79 passing tests and the package has 106, and the app's CI runs lint, typecheck, tests and build on every pull request. A ranking badge accessibility fix shipped in the app. The package is published on npm.
- **Stack:** Next.js, React, TypeScript, Mantine, Claude API, Jest, Vitest, Vercel.
- **Links:** [Live demo](https://title-generator-client.vercel.app/), [app source](https://github.com/natalieolivo/title-generator-client), [package source](https://github.com/natalieolivo/title-generator), [npm](https://www.npmjs.com/package/@natalieolivo/title-generator)

### edu-ai-hub

- **Problem:** News about AI in education is spread across university blogs, ed-tech outlets and education communities.
- **Built:** A news aggregator that pulls RSS and Atom feeds from 30 curated sources into one Postgres database. It filters general education feeds down to AI-related items and stores titles, short excerpts and links, not full articles.
- **Result:** The feed ingestion pipeline is built and merged. The reader-facing pages are in progress.
- **Stack:** Next.js, TypeScript, Postgres, Tailwind CSS, Vercel.
- **Links:** No public demo yet. The repository is private.

### omscs-tracker

- **Problem:** Students in the Georgia Tech OMSCS program need one place to keep their courses, grades and assignment due dates.
- **Built:** An iOS app with a local SQLite schema for courses and assignments, and Courses, Assignments and Progress tabs.
- **Result:** Early stage. The app scaffold, local database schema and data types are in place. It is not published.
- **Stack:** Expo, React Native, Expo Router, SQLite, TypeScript.
- **Links:** No public demo yet. The repository is private.

## Running this site

This site needs Hugo 0.128.0 or later, because `layouts/partials/head.html` uses `css.Sass`. Hugo 0.170 and later needs [Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass) installed. Earlier versions need the extended edition.

```bash
git submodule update --init
hugo server
```

The theme is `nomad-tech`, included as a git submodule.