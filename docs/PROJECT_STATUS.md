# Make My Marriage project status

This file tracks implemented milestones and significant work still pending. For approved requirements and technical contracts, see the [PRD](PRD.md), [system design](SYSTEM_DESIGN.md), [database design](DATABASE_DESIGN.md), and [API design](API_DESIGN.md).

## Completed milestones

### Project scaffold

- Set up Next.js App Router, strict TypeScript, Tailwind CSS, ESLint, and the dependency lockfile.
- Added page shells for the homepage, sign-in, registration, wedding setup, organizer joining, the organizer dashboard, and guest invitations.
- Verified that lint, TypeScript checks, and the production build passed at scaffold completion.

### Homepage

- Built the responsive homepage at `/` using the final Stitch homepage and the Editorial Union theme. Shared tokens cover color, typography, spacing, and corners. Fonts, the logo, and the wedding portrait are served locally.
- Added the dashboard preview, planning and guest feature cards, and FAQ. The Guest Journey explains how a ceremony QR code opens the guest upload page and how a separate private link grants gallery access. The homepage also describes the wedding calendar, vendor discovery, and optional YouTube Live.
- Tightened the hero spacing so the dashboard preview appears higher. The production build passed, and Chrome checks at 320, 390, 1280, and 1600 px confirmed working navigation and FAQ controls, loaded images, and no horizontal overflow. Lint completed with four existing warnings in an unrelated file.

## Pending implementation

- Sign-in, registration, wedding setup, organizer joining, the dashboard, and guest invitations are route shells. Authentication, membership checks, token validation, and database workflows are pending.
- The dashboard preview uses sample data. The homepage describes planned capabilities including RSVP, QR photo uploads, private galleries, vendor discovery, calendar, and livestream support. These workflows are pending.
