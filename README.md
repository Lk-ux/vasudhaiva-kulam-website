# Vasudhaiva Kulam Website

The Vasudhaiva Kulam website introduces the organisation and its work,
connects people with community initiatives, and makes it easier to donate or volunteer.

The organisation is inspired by the Indian philosophy **Vasudhaiva Kutumbakam**
— “the world is one family” — and focuses on education, health, community
welfare, and environmental stewardship.

**Website:** https://vasudhaiva-kulam.vercel.app

## What the website includes

- **Home:** An introduction to the organisation, impact statistics, and links
  to its core initiatives.
- **Our causes:** A searchable and filterable overview of four initiatives:
  Education, Health, Community Welfare, and Environment. Each initiative has
  its own detail page with focus areas, programmes, and ways to participate.
- **About:** The organisation's story, mission, and team.
- **Donate:** UPI payment details and a QR code that visitors can copy, share,
  or download.
- **Join us:** A volunteer-interest form.
- **Contact:** Contact details, a map, and general contact channels. The combined
  institutional / CSR partnership enquiry form is temporarily unavailable.
- **Privacy:** Information about the website's privacy practices.

The site uses English and Hindi content in selected sections. Volunteer
interest submissions are handled through Formspree.

## Technology

- [Astro](https://astro.build/) for the website and page routing.
- [Tailwind CSS](https://tailwindcss.com/) v4 for styling, integrated through
  Vite.
- TypeScript for structured initiative data and application code.
- [Leaflet](https://leafletjs.com/) and
  [OpenStreetMap](https://www.openstreetmap.org/) for the contact-page map.

The project requires **Node.js 22.23.4 or later**. The GitHub Actions workflow
uses Node.js 24.

## Getting started

### Prerequisites

- Node.js 22.23.4 or later
- npm

### Install dependencies

Clone the repository and install the locked dependencies:

```bash
git clone https://github.com/Lk-ux/vasudhaiva-kulam-website.git
cd vasudhaiva-kulam-website
npm ci
```

### Start the development server

```bash
npm run dev
```

Astro serves the site locally at [http://localhost:4321](http://localhost:4321)
by default.

## Available commands

| Command                | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Start the local Astro development server.              |
| `npm run build`        | Build the production site into `dist/`.                |
| `npm run preview`      | Preview the production build locally.                  |
| `npm run lint`         | Run ESLint on the application and configuration files. |
| `npm run format`       | Format project files with Prettier.                    |
| `npm run format:check` | Check formatting for changed files.                    |
| `npm run typecheck`    | Run `astro check`.                                     |
| `npm run check`        | Run linting, formatting checks, and type-checking.     |

Before submitting a change, run:

```bash
npm run check
npm run build
```

## Project structure

```text
.
├── public/                 # Public files served from the site root
├── scripts/                # Project maintenance scripts
├── src/
│   ├── assets/             # Images and brand assets
│   ├── components/         # Shared Astro components
│   ├── data/               # Initiative and homepage statistics data
│   ├── layouts/             # Shared page layouts
│   ├── pages/               # File-based routes and initiative detail pages
│   └── styles/              # Global and page-specific styles
├── .github/workflows/      # GitHub Actions CI workflow
├── DESIGN.md               # Visual design system and UI guidelines
├── QA_CHECKLIST.md         # UI/UX and frontend verification checklist
├── astro.config.mjs        # Astro and canonical site configuration
└── package.json            # Dependencies and npm scripts
```

### Where to make common changes

- Update initiative descriptions, programmes, focus areas, and calls to action
  in `src/data/causes.ts`.
- Update the homepage impact statistics in `src/data/stats.ts`.
- Edit page content in `src/pages/` and shared UI in `src/components/`.
- Keep visual changes aligned with the design guidance in `DESIGN.md`.
- Use `QA_CHECKLIST.md` to verify meaningful UI changes and record any checks that could not be performed.

## Continuous integration

The GitHub Actions workflow in `.github/workflows/ci.yml` runs on pushes to
`main` and on pull requests. It installs dependencies with `npm ci`, runs
`npm run check`, and builds the site with `npm run build`.

## Contributing

Changes that improve the website, its accessibility, content, or maintainability
are welcome. For a contribution:

1. Create a branch for your change.
2. Make the change and run `npm run check` and `npm run build`.
3. Open a pull request with a clear summary of the change.
