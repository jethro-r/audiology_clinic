# CLAUDE.md

Guidance for Claude Code when working with this repository.

## Project Overview

Veritas Hearing marketing website for an independent audiology clinic in Hamilton, New Zealand.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma 6, PostgreSQL (Neon)

### Key Features
- Marketing pages (Home, About, Services, Hearing Aids, Team, Resources, Contact, Booking, Privacy Policy)
- Admin CMS with media library (services, team, articles, FAQs, settings)
- Database-driven content via direct Prisma queries (no internal API fetch pattern)
- Custom animation system using IntersectionObserver (no framer-motion)
- Navigation progress bar for client-side transitions
- Hearing aids page with lightbox (yet-another-react-lightbox)
- Image optimization pipeline (WebP preferred, images in `public/frontend/`)
- Consent-gated third-party tracking (Google Tag Manager) via `ConsentProvider`
- Seasonal Christmas theme on the homepage (1 Nov – 25 Dec every year; decoration only)

## Environments

- **Local:** `.env.local` → `npm run dev` (Next.js reads `.env.local`; Prisma CLI does **not**)
- **Staging:** `docker compose up -d --build` (uncomment the prod URL in `.env` temporarily — see below)
- **Production:** Vercel → Auto-deploy from GitHub

All environments use Neon PostgreSQL. Only `DATABASE_URL` required.

### ⛔ Production database rules (READ THIS)

The `DATABASE_URL` in `.env` is the **live production Neon database** — treat
it with extreme caution. (A dedicated staging database is planned; until it
exists, local dev uses the throwaway Docker Postgres via `.env.local`, which
Next.js reads automatically — the Prisma CLI does not, so prefix `db:*`
commands with the local `DATABASE_URL` explicitly.)

- **Seed scripts do not exist in this repo, by design** (removed 2026-11-08
  after a seed wiped production; re-adding one needs a deliberate decision).
  Local databases are populated with `npm run db:dump:remote` (read-only
  prod copy) or by entering content through the admin.
- Production schema pushes follow the user's explicit go-ahead only.

## Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build (includes prisma generate)

# Database
npm run db:push          # Push schema changes
npm run db:studio        # Open Prisma GUI
npm run db:dump:remote   # Dump remote DB to local (use --dry-run first)

# Staging
docker compose up -d --build
```

## Architecture

### Pages — `src/app/(site)/`

All public pages live in a Next.js route group with a shared server layout that fetches footer services. Pages are async server components that call Prisma directly and pass data to client components.

| Route | Server data | Client component |
|-------|------------|-----------------|
| `/` | `getServicesDirect`, `getFaqsDirect` | `HomePageContent` |
| `/about` | Static | — |
| `/services` | `getServicesDirect` | `ServicesContent` |
| `/hearing-aids` | Static data from `hearingAidData.ts` | Multiple HA components |
| `/team` | `getTeamMembersDirect` | `TeamContent` |
| `/resources` | `getArticlesDirect` | `ResourcesContent` |
| `/resources/articles/[slug]` | `getArticleBySlugDirect` | `ArticleContent` |
| `/booking` | Static | Cliniko iframe |
| `/contact` | Static | `ContactForm` |
| `/privacy-policy` | Static | — |

### Data Layer — `src/lib/data.ts`

Direct Prisma queries with `reactCache` + `unstable_cache` for layout-level caching. No internal API fetch pattern — server components query the database directly.

### Admin — `src/app/admin/`

Full CMS with admin auth, rich text editor (TipTap), image upload (Vercel Blob), and media library. Uses `AdminAuthWrapper` + `AdminLayout` pattern.

### Animations — `src/components/AnimateInView.tsx`

Custom `IntersectionObserver`-based animation wrapper (replaces framer-motion). Supports `fade-up`, `fade-left`, `fade-right` with configurable delay. Used with the `useInView` hook (`src/hooks/useInView.ts`).

### Images — `public/frontend/`

All site images live in `public/frontend/`. WebP format preferred. Brand logos are SVGs. Use Next.js `<Image>` component everywhere — never raw `<img>` tags.

### Tracking & Consent — `src/components/ConsentProvider.tsx`

Google Tag Manager is gated behind visitor consent. Nothing third-party loads until the visitor accepts. The site runs no tags of its own: GA4, Meta Pixel and anything else live in the Tag Manager container, so tags are added or changed there, not in code.

- `ConsentProvider` is a client component mounted in `src/app/(site)/layout.tsx`. It reads `veritas-cookie-consent` from `localStorage` on mount and renders the cookie banner when no choice has been recorded.
- **Accept** → writes `"accepted"` and mounts Google's Tag Manager snippet (via `next/script`). Only its `<script>` half: the `<noscript>` one is pointless behind a JavaScript consent gate.
- **Decline** → writes `"declined"`. No third-party scripts load, no events fire, no requests are made to Google or Meta.
- The provider lives in the `(site)` layout, so `/admin` pages are never tracked.
- The container's Page View trigger fires only when Tag Manager first loads, not on client-side navigation. Nothing in the site reports route changes yet; a tag that must fire on every page change needs a trigger on a data layer event, plus the site pushing it. The booking page does push `clinikoBookingCompleted` once Cliniko confirms a booking.
- Vercel Analytics + Speed Insights remain in the root layout **ungated** — they are first-party and privacy-friendly.
- Env var: `NEXT_PUBLIC_GTM_ID` (the container ID). If unset, the snippet is skipped.
- The Content-Security-Policy in `next.config.ts` already lists the domains the usual Google and Meta tags load from. A tag loading from any other domain is blocked by the browser until it is added there.

### Seasonal Theming — `src/lib/christmas.ts`

From **1 Nov to 25 Dec (inclusive) every year, New Zealand time**, the homepage wears a light Christmas design. It is decoration only — no copy, layout or data changes — and **homepage-only**: no other page renders anything festive, and out of season neither does the homepage.

**How it is wired**

- `christmasSeason()` decides the season on the server, once per render. The `(site)` layout passes the result down as `festive`, and `HomePageContent` does the same for `Hero` and `ReviewsSection`. Client components take it as a prop and never consult the clock themselves, so a page's HTML and its hydrated state agree.
- The header and footer are shared by every page, so they combine `festive` with "is this the homepage?" in `useChristmasTheme` (`src/hooks/`). That is also why the footer's element is a client component, `FooterShell`, which `Footer` fills with server-rendered content.
- The artwork is inline SVG authored in `src/components/christmas/` — nothing licensed or downloaded. `HomePageContent` mounts it once (`ChristmasDefs`), so only the homepage's HTML carries it and no browser bundle does. The pieces in `decorations.tsx` place it; each piece's box is declared once, in `artwork.ts`, and read by both its symbol and its instances (a `<use>` begins at the origin of its coordinate system, so mismatched boxes draw offset).
- A box that holds decorations takes `DECORATED` from `decorations.tsx`; its `isolate` is what keeps a `-z-10` layer in front of the box's own background.

**Caching and the override**

- The homepage is cached and refreshed at most hourly, so the switch-over lands within the hour on either side of 1 Nov and 26 Dec.
- `CHRISTMAS_THEME=on|off` overrides the calendar (previewing out of season, or taking it down early). It is read when a page is rendered — for a cached page that is **build time** — so set it and redeploy; setting it only at runtime changes nothing.

**Retiring it**: delete `src/lib/christmas.ts`, `src/hooks/useChristmasTheme.ts`, `src/components/FooterShell.tsx` and the theme's three files in `src/components/christmas/` (`artwork.ts`, `decorations.tsx`, `defs.tsx`); move the footer's element back from `FooterShell` into `Footer`; then remove the `festive` props and `festive &&` branches from the layout, header, footer, `Hero`, `HomePageContent` and `ReviewsSection`, and this section.

## API Routes

- `POST /api/contact` — Contact form submission
- `POST /api/admin/upload` — Image upload to Vercel Blob
- `GET/DELETE /api/admin/media` — Media library management

## Database

**Models:** Service, TeamMember, Article, FAQ
**Location:** `prisma/schema.prisma`
**Seeding:** none — seed files removed by design; populate local via `db:dump:remote` or the admin

### ⚠️ Database Safety

**Never modify the database without explicit user permission — and for the production Neon database, never touch it at all unless the user names it explicitly in the current conversation.** Always report what you find and let the user decide whether to make changes. See "Production database rules" under Environments above.

## Design System

### Key Colors
- Primary: `#183D2D` (forest green)
- Secondary: `#C6A667` (gold)
- Background: `#F7F5EF` (cream)

### Rules
- Use white for main content, cream for alternating sections
- Hero sections: `bg-primary` with white text
- **Never** use `<strong>` or `<b>` in body text
- Always use section components: `PageHero`, `Section`, `SectionHeader`, `CTASection`
- Typography: Geist typeface (loaded via `geist` npm package)

## Utility Scripts

- `scripts/optimize-images.ts` — Batch convert/compress images using sharp
- `scripts/dumpRemoteDb.ts` — Dump remote DB to local (supports `--dry-run`, `--skip-images`, `--force`)

## Strategy & Status Docs

`docs/` holds the three planning documents (Growth Playbook, Plan of implementation, Developer Handoff). They are the single source of truth for strategy and status. Dated inline notes (e.g. **[8 Oct 2026]**) record shipped work and expired premises — update those annotations when completing or invalidating planned work, rather than creating parallel status files. `sam/` (untracked) holds client-supplied material and scratch notes only.
