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

### Organizer account access

- Built the Stitch sign-up and sign-in screens using the shared Editorial Union theme. Users can create a MongoDB-backed account, sign in, sign out, and return to a pending organizer invitation after authentication.
- Added the registration, login, logout, and current-user APIs. Accounts use a unique normalized email and a password hash. Protected pages verify the session and current membership before routing users to wedding setup or the dashboard.
- Auth indexes are provisioned in a separate database step. Login applies a capped delay based on recent failed attempts for the email and keeps the request-source limit in front of password verification.
- Verified the production build and the API flow against isolated MongoDB, including duplicate signup, origin checks, expiry, session invalidation, and throttling. Chrome verified form validation, password visibility, signup, sign-out, and sign-in at desktop and mobile widths.
- Rechecked signup and sign-in on `localhost:3000` against the configured MongoDB Atlas database after the review fixes. Verified repeatable index provisioning with isolated MongoDB and confirmed the required indexes already exist in Atlas. Cross-tab checks confirmed that two tabs share sign-in state and that signing out in one tab blocks subsequent protected requests from the other. Disposable accounts were removed. Production HTTPS cookie behavior remains unverified.

## Pending implementation

- Password recovery, profile editing, wedding creation, organizer invitation validation and acceptance, dashboard content, and family invitation and RSVP workflows are pending.
- The dashboard preview uses sample data. The homepage describes planned capabilities including RSVP, QR photo uploads, private galleries, vendor discovery, calendar, and livestream support. These workflows are pending.
