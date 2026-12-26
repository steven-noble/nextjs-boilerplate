# NextJS Boilerplate

A reusable starting point for building modern web applications with Next.js and React.

This project provides a structured application foundation with an emphasis on maintainability, consistency and developer experience. Rather than starting every project from scratch, it brings together a set of established tools, conventions and architectural patterns that can be adapted to different project requirements.

The boilerplate includes TypeScript, Tailwind CSS, ESLint and Storybook, with a clear separation of application code, reusable components and supporting libraries.

Storybook provides an isolated environment for developing, documenting and testing UI components independently of the main application.

The aim is to establish a consistent foundation for new projects, reduce repetitive setup work and provide a sensible structure that can grow alongside an application.

## Architecture

### Why `app`, `components` and `lib` are separate

The codebase is split into three top-level folders, each with a single responsibility:

| Folder        | Responsibility          | Contains                                                                                                                                               |
| ------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `app/`        | Routing and composition | Pages, layouts, route handlers, loading/error/not-found boundaries and site metadata (`sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`) |
| `components/` | Reusable UI             | Self-contained React components, each with its stories and tests                                                                                       |
| `lib/`        | Non-visual shared code  | Hooks, services, configuration and types                                                                                                               |

Dependencies flow in one direction: `app` → `components` → `lib`.

- `app/` is kept thin. A route assembles components and calls into `lib`, but it doesn't define reusable UI or general-purpose logic itself.
- `components/` never imports from `app/`, so a component has no knowledge of the route it's rendered on.
- `lib/` never imports from `components/` or `app/`, so its code can be used anywhere, including outside React.

Keeping these boundaries means components and utilities can be developed and tested in isolation in Storybook, without running the app. It also means they can be lifted into another project without dragging routing code with them.

Path aliases in `tsconfig.json` make these boundaries visible in imports:

```ts
import Alert from '@components/alert'
import { usePrevious } from '@lib/hooks/usePrevious'
```

### How reusable components are organised

Each component lives in its own kebab-case folder, and everything belonging to it sits alongside it:

```
components/
  alert/
    index.tsx           # the component (default export)
    alert.stories.js    # Storybook stories
    alert.test.jsx      # tests (Vitest and Testing Library)
```

- **`index.tsx` is the entry point**, so a component is imported by its folder name (`@components/alert`), not by a file path.
- **Stories and tests are colocated** with the component. When a component is moved, renamed or deleted, its stories and tests go with it.
- **Related components are grouped under a parent folder.** For example, `components/account/` contains the account layout, with `header/` and `navigation/` as subfolders. Data that only one component uses lives next to it, such as `navigation/data.ts`.
- **Components are styled with Tailwind utility classes**, using the shared theme defined in the `@theme` block of `app/globals.css`.

### Where shared utilities belong

Anything that isn't UI goes in `lib/`. The question to ask is what the code needs:

| If the code…                                 | It belongs in    | Convention                                                                                                                                                          |
| -------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| uses React state, effects or other hooks     | `lib/hooks/`     | `useThing.ts` plus a `useThing.mdx` page documenting it in Storybook                                                                                                |
| is a plain function with no React dependency | `lib/services/`  | Grouped by domain in `<domain>.service.ts` (`text`, `date`, `number`, `currency`, `object`, `browser`, `localStorage`, `server`, `auth`, `user`) with named exports |
| is an app-wide setting or constant           | `lib/config/`    | Exported from `lib/config/index.ts`, for example `baseURL` from `SITE_URL`                                                                                          |
| shares app-wide state through React context  | `lib/providers/` | A provider and its hook, such as `AuthProvider` and `useUser`                                                                                                       |
| talks to an API with the user's credentials  | `lib/auth/`      | For example `fetchWithAuth` in `api-client.ts`                                                                                                                      |
| is a TypeScript type shared across folders   | `lib/types/`     | `*.types.ts`                                                                                                                                                        |
| renders something                            | `components/`    | See above                                                                                                                                                           |

Services are deliberately framework-free, which makes them straightforward to unit test and reuse. Most of them are pure functions that can be called from client components, server components or route handlers. The exceptions are services that touch browser APIs (`browser`, `localStorage`), which must only run on the client.

### How Storybook fits into the workflow

Storybook is the place where components are built and documented. It isn't a separate project: it reads stories and docs straight from the source tree (see `.storybook/main.ts`):

- component stories from `components/**` and `app/**`
- hook documentation from `lib/**/*.mdx`
- project-wide documentation from `stories/`

`.storybook/preview.ts` imports `app/globals.css`, so components render with exactly the same Tailwind styles as in the app.

The sidebar is organised into these sections:

- **Introduction**: an overview of the library and how to navigate it.
- **Components**: every reusable component, with a story for each meaningful state (for example, the info, success and error variants of an alert).
- **Developers**: documentation for hooks and services, and guides such as generating the sitemap.
- **Design System**: the reference for colours, typography, spacing, shadows, shape, breakpoints, animation, icons, accessibility and brand assets, in `stories/design-system/`.
- **Pages**: full pages from `app/` rendered in Storybook, to check how components work together, in `stories/pages/`.

The intended workflow is component-driven:

1. **Build new UI in Storybook first.** Create the component folder and write stories for its states before wiring it into a route. Edge cases such as empty, loading, error and long content are easy to reach in a story and hard to reach in a running app.
2. **Check it against the design system** pages, so it uses the agreed colours, spacing and typography.
3. **Compose it into a route in `app/`.** By this point the component is already tested and documented.
4. **Add or update a page story** when a page's layout changes, so the full composition can be reviewed in one place.

Run Storybook locally with:

```bash
npm run storybook
```

It opens at [http://localhost:6006](http://localhost:6006).

## Getting Started

This project uses npm and needs Node 24 or later (see `.nvmrc`). Install the dependencies, then run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

### Setting up a new project

Replace these placeholders for each client:

- **Name and description**: `name` and `description` in `lib/config/index.ts`. They are used for the page metadata, the Open Graph image and the web app manifest.
- **App icons**: the PNGs in `public/icons/` (`icon36.png` to `icon512.png`). Keep the same file names, or update the sizes in `app/manifest.ts`.
- **Favicon**: `app/favicon.ico`.
- **Logo mark**: the placeholder initial in `app/opengraph-image.tsx`.

### Scripts

| Script                 | What it does                                             |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Starts the development server                            |
| `npm run build`        | Builds the site for production                           |
| `npm run lint`         | Lints with ESLint                                        |
| `npm run typecheck`    | Type-checks with TypeScript                              |
| `npm run format`       | Formats every file with Prettier                         |
| `npm run format:check` | Checks formatting without changing files                 |
| `npm test`             | Runs the tests with Vitest in watch mode                 |
| `npm run test:e2e`     | Builds the site and runs the Playwright tests against it |
| `npm run test:e2e:ui`  | The same, in Playwright's interactive window             |
| `npm run storybook`    | Starts Storybook                                         |

The CI workflow in `.github/workflows/ci.yml` runs the format check, lint, typecheck, tests, build and end-to-end tests on every pull request and every push to `master`.

### Testing

| Tests                             | Location                          | Use them for                                                                                                     |
| --------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Unit and component tests (Vitest) | Next to the code, as `*.test.tsx` | How a component, hook or function behaves. They're fast, so most tests belong here                               |
| End-to-end tests (Playwright)     | `e2e/`, as `*.spec.ts`            | What only a real browser and production build can show: page loads, status codes, headers and full user journeys |

The end-to-end tests that come with the boilerplate are deliberately general, so they keep working once the placeholder homepage is replaced. For each project, add its main pages to `e2e/accessibility.spec.ts` and a spec for each important journey, such as a contact form or checkout.

Before running them for the first time, download the browser:

```bash
npx playwright install chromium
```

They run on port 3100, so the development server can stay open.

### Dependency updates

Dependabot (`.github/dependabot.yml`) opens pull requests every Monday, and CI checks each one:

- Next.js and React are updated together, and so is Storybook.
- All other minor and patch updates share one pull request.
- Every other major version gets its own.

New releases wait a week before they are proposed, except security updates. Security updates also need to be turned on for each repository, in its settings on GitHub.

Two packages need updating by hand, because Dependabot skips aliased packages: `typescript` and `@typescript/native` in `package.json`. Major versions of ESLint and `@types/node` are held back; the config explains why.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values for the project.

| Variable              | Description                                                                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`            | The site's public URL, e.g. `https://example.com`. Used for `metadataBase`, the sitemap and robots.txt.                                        |
| `NEXT_PUBLIC_API_URL` | Base URL of the API that `useQuery` calls, e.g. `https://api.example.com`. Leave it empty to call this site's own routes.                      |
| `JWT_SECRET`          | Signs the tokens in `lib/services/auth.service.ts`. Only needed if the project uses that service. Generate one with `openssl rand -base64 32`. |

If `SITE_URL` isn't set, the site URL falls back to the Vercel production domain, then `http://localhost:3000`. Set it in the hosting environment for each project so social images, the sitemap and robots.txt use the live domain.

Next.js includes any variable starting with `NEXT_PUBLIC_` in the browser code, so never put a secret in one. It also fixes the value when the site is built, so rebuild after changing it.

## Security headers

`next.config.mjs` sends these headers with every response, and turns off the `X-Powered-By` header:

| Header                      | Value                                                                      | Why                                                                      |
| --------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `Strict-Transport-Security` | `max-age=63072000`                                                         | Browsers only connect over HTTPS for two years after a visit             |
| `X-Content-Type-Options`    | `nosniff`                                                                  | Stops browsers guessing a file's type from its contents                  |
| `X-Frame-Options`           | `SAMEORIGIN`                                                               | Only this site can embed its pages in an iframe, to prevent clickjacking |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`                                          | Other sites only see the domain a visitor came from, not the full URL    |
| `Permissions-Policy`        | `camera=(self), microphone=(self), geolocation=(self), browsing-topics=()` | Embedded iframes can't use the camera, microphone or location            |

Review them for each project:

- If the site needs to be embedded on another domain, remove `X-Frame-Options` and use a `frame-ancestors` Content Security Policy that lists the allowed domains.
- Add `includeSubDomains` to `Strict-Transport-Security` only once every subdomain serves HTTPS.
- A Content Security Policy isn't included, because it depends on the scripts, fonts and services each site loads. Add one per project; see the [Next.js Content Security Policy guide](https://nextjs.org/docs/app/guides/content-security-policy).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
