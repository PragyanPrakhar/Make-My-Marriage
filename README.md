# Make My Marriage

Next.js App Router scaffold for the wedding planning application. Product and architecture decisions are in [docs](docs).

## Local development

Use Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Run `npm run lint`, `npm run typecheck`, and `npm run build` to check the application.

### Organizer authentication

Copy `.env.example` to `.env.local` and set `MONGODB_URI` to your local MongoDB database or Atlas connection string. Generate a session secret with:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Set `JWT_SECRET_OR_PRIVATE_KEY` to that value. Set `APP_ORIGIN` to the exact origin where you open the app, such as `http://localhost:3000`. For a deployment, configure these values in the host's environment and use its HTTPS origin.

Provision the authentication indexes before using a new local database:

```sh
node --env-file=.env.local db/migrations/001-auth-indexes.mjs
```

In production, run `npm run db:provision` as a deployment step with `MONGODB_URI` set to credentials that can create indexes in the target database. The web app only checks the index definitions and reads or writes auth records. Its database user needs `listIndexes` access for the two auth collections. You can rerun provisioning when the same indexes already exist.

The [environment template](.env.example) also lists the planned settings for email, background jobs, photo storage, and vendor discovery. Leave those entries commented until their features are implemented.

### Browser hydration warnings

If a hydration warning lists `bis_skin_checked`, `bis_register`, or `__processed_*` attributes, open `http://localhost:3000` in a browser profile with extensions disabled to check for browser-side injection. If the warning disappears, disable the extension's access to `localhost` or use the clean profile for development. Keep React's hydration warnings enabled so genuine rendering mismatches remain visible.

## Page routes

| Route | Intended access and purpose |
| --- | --- |
| `/` | Public landing page |
| `/login`, `/register` | Sign in or create an organizer account |
| `/setup` | Signed-in user without an active wedding. Wedding creation is pending. |
| `/join/[token]` | Preserves the invitation path through signup or sign-in. Invitation acceptance is pending. |
| `/app` | Requires an active wedding membership. Dashboard content is pending. |
| `/invite/[token]` | Placeholder for family invitation and RSVP |

Authentication exposes `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, and `GET /api/auth/me`. Password recovery and profile editing are pending.

Add feature code under `src/modules/<feature>` when its first slice needs it. Keep business rules and persistence inside the owning module, expose service functions for cross-module access, and keep Next.js Route Handlers thin. Put shared design primitives in `src/components/ui` and shared layout components in `src/components/layout`. Colocate unit tests with their feature. Add integration and browser tests under `tests/integration` and `tests/e2e` when there are flows to verify.
