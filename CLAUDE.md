# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start dev server with Turbopack
pnpm build      # Production build with Turbopack
pnpm start      # Run production server on port 3010
pnpm lint       # Run ESLint
```

## Architecture

Single-page portfolio site built with Next.js 15 App Router. The home page (`src/app/(site)/page.tsx`) composes 7 full-width sections in sequence: Hero → About → Portfolio → Services → Testimonials → Contact → FAQ.

**Component organization:**
- `src/components/home/[section-name]/` — each page section has its own directory
- `src/components/home/helper/index.ts` — contact form field definitions
- `src/components/shared/` — Navbar, Footer, ContactButton (used across the layout)
- `src/components/ui/` — shadcn/ui components (do not modify manually; use shadcn CLI)
- `src/components/admin/` — admin form, one file per tab in `tabs/`
- `src/lib/content/` — content schema (zod), defaults, and MongoDB store

**Data flow:** Site content is one MongoDB document, edited at `/admin`. `getSiteContent()` in `src/lib/content/store.ts` loads it on every request and the home page passes each section its part as props. `src/lib/content/defaults.ts` is used until the first save or if the database is unreachable; after the first save, editing it does not change the site. When adding a field to `schema.ts`, give it a zod `.default()`, or content already saved will fail validation.

**Admin:** One user, set by env vars; the session is a signed cookie (`src/lib/admin-auth.ts`). Every `/api/admin/*` route except login and logout must check `isAdmin()`. Uploads go from the browser straight to Cloudinary using a signature from `/api/admin/upload-signature`. Required env vars (never in `.env`, which is committed):
```
MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET,
CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
```

**Contact form:** The form POSTs to `/api/contact` (nodemailer via Gmail SMTP). Required env vars:
```
SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_TO
```

**Styling:** Tailwind CSS v4 with custom CSS variables defined in `src/app/globals.css`. Brand colors use `oklch()` format. Use `cn()` from `src/lib/utils.ts` for conditional class merging. Font stack: Poppins (body) + DrukCyr (headings, loaded from `public/fonts/`).

**Animations:** Framer Motion throughout. Pattern is `whileInView` with `viewport={{ once: true }}` for scroll-triggered entrance animations. Use `AnimatePresence` for conditional renders (modals, mobile menu).

**Client vs Server components:** Mark interactive components with `"use client"` (forms, navigation, video player, portfolio tabs). Static layout and content sections can remain as Server Components.

**Path alias:** `@/*` maps to `src/*`.

## Deployment

Push to `main` triggers GitHub Actions: builds a Docker image, pushes to Docker Hub, then deploys via SSH to a VPS running on port 3010 (container name: `jahid-portfolio`). The admin env vars come from `~/jahid-portfolio.env` on the VPS; the deploy stops if that file is missing.
