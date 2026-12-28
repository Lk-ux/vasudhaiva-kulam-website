# Vasudhaiva Kulam Website

The Vasudhaiva Kulam website introduces the organisation and its work, connects people with community initiatives, and makes it easier to donate or volunteer.

The organisation is inspired by the Indian philosophy **Vasudhaiva Kutumbakam** — “the world is one family” — and focuses on education, health, community welfare, and environmental stewardship.

**Website:** https://vasudhaiva-kulam.vercel.app

## What the website includes

- **Home:** An introduction to the organisation, impact statistics, and links to its core initiatives.
- **Our causes:** A searchable and filterable overview of four initiatives: Education, Health, Community Welfare, and Environment. Each initiative has its own detail page with focus areas, programmes, and ways to participate.
- **About:** The organisation's story, mission, and team.
- **Donate:** UPI payment details and a QR code that visitors can copy, share, or download.
- **Join us:** A volunteer-interest form.
- **Contact:** Contact details, a map, and general contact channels. The combined institutional / CSR partnership enquiry form is temporarily unavailable.
- **Privacy:** Information about the website's privacy practices.

The site uses English and Hindi content in selected sections.

## Technology and architecture

The site uses **Astro**, **TypeScript**, and **Tailwind CSS v4** (through the Vite integration).

Astro is a good fit for the current requirements: this is primarily a content-oriented public website, with page-oriented routes, reusable components, and a limited amount of browser-side interaction. Static generation keeps delivery straightforward and avoids introducing a server runtime for functionality the site does not currently require. TypeScript supports structured initiative data, while Tailwind provides the existing styling system.

Prefer solving isolated requirements within this stack. A framework or rendering-mode change should be considered only when a concrete requirement cannot be met adequately with the current architecture. Examples might include a confirmed need for server-side processing, an editorial workflow that the existing content model cannot support, a deployment constraint, or a measured performance bottleneck. Any proposal should identify the unmet requirement, compare the expected benefit with implementation and ongoing maintenance costs, and explain how the change could be rolled back. Do not migrate for novelty or preference alone.

### Project structure

```text
.
├── public/                 # Public files served from the site root
├── scripts/                # Project maintenance scripts
├── src/
│   ├── assets/             # Images and brand assets
│   ├── components/         # Shared Astro components
│   ├── data/               # Initiative and homepage statistics data
│   ├── layouts/            # Shared page layouts and document shell
│   ├── pages/              # File-based routes and initiative detail pages
│   └── styles/             # Global and page-specific styles
├── .github/workflows/      # GitHub Actions workflows
├── DESIGN.md               # Visual design system and UI guidelines
├── QA_CHECKLIST.md         # UI/UX and frontend verification checklist
├── astro.config.mjs        # Astro site URL and Vite/Tailwind integration
└── package.json            # Dependencies, runtime requirement, and npm scripts
```

### Where to make common changes

- Update initiative descriptions, programmes, focus areas, and calls to action in `src/data/causes.ts`.
- Update homepage impact statistics in `src/data/stats.ts`.
- Edit page content in `src/pages/` and shared UI in `src/components/`.
- Keep visual changes aligned with `DESIGN.md` and the active tokens in `src/styles/global.css`.
- Use `QA_CHECKLIST.md` to guide relevant UI checks and record checks that could not be performed.

## External services and deployment

The repository currently references these external services:

- **Vercel:** The public site is deployed at the URL above, and Vercel preview deployments are reported on pull requests. The repository does not contain a Vercel project configuration file. Confirm project-level settings in the Vercel dashboard before relying on a particular runtime, serverless-function capability, environment variable, or plan limit.
- **Google Fonts:** The shared page layout loads Inter, Poppins, and Material Symbols from Google Fonts.
- **Leaflet and OpenStreetMap:** The Contact page uses Leaflet for the interactive map, OpenStreetMap tiles for map imagery, and an OpenStreetMap directions URL for route planning. Follow the providers' attribution and usage requirements.
- **unpkg:** The shared page layout loads Leaflet's stylesheet from unpkg. The Leaflet JavaScript package is installed through npm.
- **Formspree:** The current Join form submits to Formspree. This is an active third-party form dependency, not a historical integration. Any replacement should be documented only after a migration has been implemented and verified; see [issue #62](https://github.com/Lk-ux/vasudhaiva-kulam-website/issues/62).

The Astro configuration sets the site's canonical URL and enables the Tailwind Vite plugin. It does not declare a server adapter or an explicit server output mode. Do not treat the `site` URL or a Vercel deployment URL alone as evidence that server-side functions are available. Verify the deployment project settings before making runtime or hosting assumptions.

No project-specific site environment variables are currently referenced by the application source or Astro configuration. The formatting-check script reads `GITHUB_EVENT_PATH` when it runs in GitHub Actions to identify the CI change range; this is supplied by the GitHub Actions environment. Do not add secrets or provider credentials to client-side code or commit them to the repository.

## Requirements

- **Node.js:** `22.23.4` or later, as declared in `package.json`.
- **npm:** Use the npm version bundled with your Node.js installation.
- Git, to clone the repository and use the formatting-check script locally.

The GitHub Actions CI workflow uses Node.js 24.

## Getting started

### Clone and install

```bash
git clone https://github.com/Lk-ux/vasudhaiva-kulam-website.git
cd vasudhaiva-kulam-website
npm ci
```

### Start the development server

```bash
npm run dev
```

Astro serves the site at [http://localhost:4321](http://localhost:4321) by default.

## Available commands

| Command                | Description |
| ---------------------- | ----------- |
| `npm run dev`          | Start the local Astro development server. |
| `npm run build`        | Build the production site into `dist/`. |
| `npm run preview`      | Preview the production build locally. |
| `npm run lint`         | Run ESLint on the application and configuration files. |
| `npm run format`       | Format project files with Prettier. |
| `npm run format:check` | Check formatting for changed files. |
| `npm run typecheck`    | Run `astro check`. |
| `npm run check`        | Run linting, formatting checks, and type-checking. |

Before submitting a change, run:

```bash
npm run check
npm run build
```

There is currently no dedicated automated application test script in `package.json`. Do not interpret a successful build or type-check as proof of browser-level behaviour or accessibility.

## Continuous integration

The GitHub Actions workflow in `.github/workflows/ci.yml` runs on pushes to `main` and on pull requests. It checks out the repository, sets up Node.js 24, installs the lockfile-defined dependencies with `npm ci`, runs `npm run check`, and builds the site with `npm run build`.

## Contributing

Changes that improve the website, its accessibility, content, or maintainability are welcome.

1. Create a branch for your change.
2. Keep the change focused and reuse existing project patterns and dependencies where practical.
3. Run `npm run check` and `npm run build`.
4. Open a pull request with a clear summary, relevant trade-offs, and the checks you ran. Mention checks that you could not run.
