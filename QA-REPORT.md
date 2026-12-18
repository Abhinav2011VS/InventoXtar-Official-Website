# InventoXtar Automated QA Report

## Run summary

| Area | Result |
|---|---:|
| Vitest component tests | 6 passed |
| Playwright E2E tests | 57 passed |
| Browser engines | Chromium, Firefox, WebKit |
| Responsive viewports | 375x812, 390x844, 768x1024, 1366x768, 1920x1080 |
| Accessibility | axe-core: 0 violations on homepage |
| Production build | Passed |
| Production dependency audit | 0 high-severity vulnerabilities |

## Tested inventory

- Home route: `/`
- Work route: `/work/`
- About route: `/about/`
- Process route: `/process/`
- Play route: `/play/`
- Contact route: `/contact/`
- Responsive header and mobile menu
- Internal pathname navigation
- Project category filters
- Dynamic project cards
- Game banner library
- External GitHub link target behavior
- Mail contact CTA
- Scroll reveal behavior
- Go-to-top control
- Direct URL loads and refresh-safe routes
- Homepage title, description, heading structure, and avatar source
- Horizontal overflow at all requested viewports
- Browser console/page errors on homepage

## Scope notes

- The application has no forms, API requests, authentication, or customer transactions, so form/API/auth test cases were not applicable.
- Game and avatar imagery are remote URLs. The suite verifies their rendered containers and configured sources without submitting data or interacting with third-party services.
- Lighthouse was not added to the dependency graph; SEO metadata and browser-level resource/console checks are covered without inventing performance scores.

## Coverage

The latest `npm run test:coverage` run reported:

- `src/App.jsx`: 96.18% statements, 90.14% branches, 86.20% functions
- Overall project: 76.36% statements, 87.67% branches, 80.64% functions

Coverage output is generated in `coverage/`.

## Reports and artifacts

- Vitest coverage HTML: `coverage/index.html`
- Playwright HTML report: `playwright-report/index.html`
- Playwright failure artifacts, if any: `test-results/`

## Commands

```powershell
npm run test              # Watch-mode Vitest
npm run test:run          # One-shot component tests
npm run test:coverage     # Component tests with V8 coverage
npm run test:e2e          # Chromium, Firefox, and WebKit
npm run test:e2e:ui       # Playwright UI mode
npm run build             # Production Vite build
```

