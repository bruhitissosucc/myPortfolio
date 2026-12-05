# Portfolio Website

A multilingual, responsive personal portfolio for presenting cybersecurity, networking, cloud computing, and system administration work.

The site is built as a dependency-free static web application using HTML, CSS, and JavaScript. It combines reusable HTML components, localized content, public project data, and individual case-study pages.

## Summary

This portfolio provides:

- A public profile and personal overview
- Featured projects and an archived project collection
- Category filters for security, networking, and cloud projects
- Individual case-study pages for public projects
- English and Vietnamese interface translations
- Light and dark themes with saved preferences
- Responsive layouts for desktop and mobile devices
- Accessible navigation and scroll-reveal interactions
- Lazy-loaded project images and reduced-motion support

Public content is controlled by the project data module. Projects with `isPublic: true` appear on the public website; unpublished or review-needed entries can remain excluded.

## Technology Stack

- **HTML5** - page structure and reusable components
- **CSS3** - design tokens, component styles, responsive layouts, and themes
- **JavaScript (ES modules)** - component loading, filtering, localization, navigation, and interactions
- **Browser Web APIs** - `fetch`, `localStorage`, `IntersectionObserver`, and the History/URL APIs

There is no npm package manifest, build system, framework, database, or server-side application in the current repository.

## Main Features

### Portfolio Sections

The main page assembles the following sections:

- Navigation
- Hero/profile introduction
- Technical highlights
- Featured projects
- Project archive
- Skills
- About
- Contact
- Footer

The HTML components are loaded from the `components/` directory at runtime.

### Project Filtering

Projects are grouped into:

- All projects
- Security
- Networking
- Cloud

The filter view updates project counts and the featured/archive cards dynamically.

### Case Studies

Each public project can open a dedicated case-study page through `projects/case-study.html?id=<project-id>`.

Case studies include:

- Localized project title and summary
- Project period
- Ownership/evidence status
- Objective
- Technologies
- Implementation steps
- GitHub or demo links when available

An unknown or unpublished project ID displays a safe not-found page.

### Localization

The interface supports English and Vietnamese. Translations are stored in `js/data/translations.js`, and project-specific translations are linked to project IDs.

The selected language is stored in `localStorage` and restored on the next visit.

### Theme

The site supports light and dark themes. Theme initialization runs before the main module loads to reduce flashing, while the user's choice is retained in `localStorage`.

### Navigation and Motion

The JavaScript modules provide:

- Mobile navigation
- Scroll spying
- Back-to-top behavior
- Scroll reveal effects
- Footer year updates
- Email copy interactions

## Repository Structure

```text
.
├── index.html                  # Main document and component slots
├── script.js                   # Main JavaScript entry point
├── style.css                   # Global stylesheet entry point
├── components/                 # Reusable HTML page sections
├── js/
│   ├── data/                   # Project and translation data
│   └── modules/                # UI, navigation, theme, and i18n modules
├── projects/
│   ├── case-study.html         # Dynamic case-study page
│   └── case-study.js           # Public project rendering
├── styles/                     # Base, component, theme, and responsive styles
├── assets/                     # Images and visual project assets
├── reports/                    # Publicly linked reference materials
├── docs/
│   └── PORTFOLIO_REQUIREMENTS.md
└── scripts/
    └── validate_skill_pack.py
```

## Running Locally

The site must be served over HTTP. Opening `index.html` directly with `file://` does not work because it loads components with `fetch` and uses JavaScript modules.

From the repository root, start a small local server:

```powershell
python -m http.server 8080
```

Then open:

```text
http://localhost:8080/
```

You can also use the Live Server extension or another local static server.

## Updating Projects

Public project metadata is maintained in `js/data/projects.js`. Each project is expected to provide:

- A stable `id`
- A public visibility flag
- A category
- Title and summary content
- Period
- Image path
- Technology tags
- Objective and implementation steps
- Optional GitHub or demo links

The project translation overrides are maintained in `js/data/translations.js`.

When adding a public project:

1. Add the project data entry.
2. Set `isPublic: true` only for content that should be visible.
3. Add English and Vietnamese text where applicable.
4. Add the image under `assets/`.
5. Verify the case-study URL and project ID.
6. Check that category and filter values match existing keys.

Projects that are drafts, inconsistent, or awaiting review should remain non-public. The public case-study renderer also checks `isPublic` before rendering project content.

## Privacy and Security

No credentials, environment variables, private keys, administrator passwords, or database configuration are required by the current static implementation.

For repository hygiene:

- Do not commit passwords, tokens, private keys, personal credentials, or internal-only documents.
- Keep public demo links and external URLs appropriate for public visitors.
- Review project images and reports before publishing to ensure they contain no confidential information.
- Use the repository's project requirements as the source of truth for content and security decisions.

The requirements document defines an intended future administrator area and server-side authorization model. That private administrator implementation is not present in the current static repository.

## Validation

The repository includes a skill-pack validator:

```powershell
python .\scripts\validate_skill_pack.py
```

This command checks skill-pack structure and frontmatter. It does not validate the portfolio's browser behavior.

For manual browser verification, check:

- Homepage loading over HTTP
- Component rendering
- English/Vietnamese switching
- Light/dark theme switching
- Mobile navigation
- Project category filters
- Public case-study routes
- Not-found behavior for unknown project IDs
- Layout and overflow at common desktop/mobile widths

## Deployment

Because the application is static, it can be deployed to any service that serves HTML, CSS, JavaScript, components, and assets correctly.

No build step is currently required. Preserve the repository structure, especially the `components/`, `js/`, `projects/`, `styles/`, and `assets/` directories.
