# Make My Marriage

Next.js App Router scaffold for the wedding planning application. Product and architecture decisions are in [docs](docs).

## Local development

Use Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Run `npm run lint`, `npm run typecheck`, and `npm run build` to check the scaffold.

### Browser hydration warnings

If a hydration warning lists `bis_skin_checked`, `bis_register`, or `__processed_*` attributes, open `http://localhost:3000` in a browser profile with extensions disabled to check for browser-side injection. If the warning disappears, disable the extension's access to `localhost` or use the clean profile for development. Keep React's hydration warnings enabled so genuine rendering mismatches remain visible.

## Route shells

| Route | Intended access and purpose |
| --- | --- |
| `/` | Public landing page |
| `/login`, `/register` | Public account entry points |
| `/setup` | Signed-in user without an active wedding creates a wedding and becomes its first Admin |
| `/join/[token]` | Eligible signed-in user accepts an organizer invitation |
| `/app` | Signed-in organizer with an active wedding accesses the workspace |
| `/invite/[token]` | Family invitation and RSVP via a valid link |

The route shells display placeholders. Authentication, membership checks, token validation, and data access are future slices. Use the approved Stitch assets when implementing the full screens.

Add feature code under `src/modules/<feature>` when its first slice needs it. Keep business rules and persistence inside the owning module, expose service functions for cross-module access, and keep Next.js Route Handlers thin. Put shared design primitives in `src/components/ui` and shared layout components in `src/components/layout`. Colocate unit tests with their feature. Add integration and browser tests under `tests/integration` and `tests/e2e` when there are flows to verify.
