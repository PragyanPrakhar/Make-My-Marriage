<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project progress

Update [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) in the same change that delivers a major feature or project milestone. Record what users can do, how it was verified, and any significant work still pending. Distinguish working features from page shells and previews. Keep routine fixes in Git history and use the approved design documents for requirements and contracts.

## Feature setup

At the start of a feature that needs a database or external service, check what is configured and surface any missing setup while implementation is underway. Prepare local configuration where possible, document required variables in the example env file, and ask early for decisions such as local versus hosted infrastructure. Keep secrets in ignored local files or the deployment provider's secret settings. Verify against the intended environment when access is available, and call out isolated testing explicitly.

## Interview preparation

Update the local-only, Git-ignored `docs/INTERVIEW_PREP.md` when delivering a major feature if the file is present. Add a short explanation, important implementation decisions and trade-offs, likely interview questions with answers, and what was verified. Keep résumé wording grounded in delivered work, label planned flows clearly, and omit credentials, private test data, and unmeasured claims.

## API response contract

Follow sections 4 and 5 of [docs/API_DESIGN.md](docs/API_DESIGN.md) for all application API handlers. Use `{ data, meta: { requestId } }` for JSON successes and `{ error: { code, message, details? }, meta: { requestId } }` for JSON errors. Use stable error codes and the documented HTTP status. Put pagination metadata under `meta` and return an empty body for `204 No Content`. Use a server-generated request ID and send the same value in `X-Request-Id` and the JSON envelope when there is a body. Reuse shared response helpers across feature modules and verify the response shape when adding or changing endpoints.
