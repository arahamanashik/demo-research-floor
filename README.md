# Research Floor — Design Concept 2026 (local prototype)

Static HTML/CSS prototype of the "Aurora Editorial" redesign for researchfloor.com.
It mirrors the Figma file (https://www.figma.com/design/42tLJfqnF7WbzhWmeeodXc) and adds the screens that
were not finished there (reviewer dashboard, style guide).

## Open it
Double-click `index.html` (the interactive-globe homepage, the demo’s entry point; `screens.html` lists every screen) (no build step or server needed). An internet connection is only needed for the
Google Fonts (Instrument Serif + Inter); without it the pages fall back to system fonts.

## Screens
| File | Screen |
|---|---|
| `index.html` | **Entry point** — homepage with the interactive D3 globe (drag to spin, click a country or use the country menu; `?country=050` opens a country) |
| `home.html` | Classic homepage with the static globe, kept for comparison (`#menu` opens the mobile menu) |
| `screens.html` | Hub — overview of all screens for review (the concept bar’s “All screens” link) |
| `home-globe.html` | Redirects to `index.html` (old link) |
| `mobile.html` | 390 × 844 device previews |
| `subject-economics.html` | Subject landing page (`#modal` shows the login gate) |
| `publications.html` | Publications search & filters |
| `paper.html` | Paper detail with citation and peer-review record |
| `auth.html` | Register as a researcher or apply for a position (same 8 positions as `apply.html`; `?join=editors` preselects one) with links for donors and partners; shows the welcome email. `?tab=login`, `?tab=reset`, `?next=submit.html` |
| `submit.html` | Legal notice, then the 5-step submission wizard and the “Thank you for the submission.” email (`?revision=RF-SUB-2026-0712` for a revision) |
| `dashboard.html` | Researcher dashboard (sidebar jumps to papers, tracking, comments, certificates and notifications; `?filter=published`) |
| `reviewer.html` | Review desk per the User Guideline: Investigation Report, refer / publish / remove with liability, role rules via “Viewing as”, queues via `?queue=` |
| `help.html` | Help centre: the client’s User Guideline (§1–6 + title changes), FAQ, research guidelines, publication policy, contact (`?role=<key>#other-users`) |
| `council.html` | Global Research Council: all members (subject filter, search, `?subject=ICT`), the editors panel (`#editors`) and what each of the seven positions does (`#structure`) |
| `member.html` | One council member’s profile: biography, facts, expertise, council role, previous / next (`?id=belinda-wong`; unknown ids show “Member not found”) |
| `apply.html` | Apply to join in a role: Terms & Conditions → Agreed → application form → email (`?role=principal-research-fellow` etc.) |
| `donate.html` | Donation note → OK. Proceed → financial contribution message (`?amount=100`) |
| `directory.html` | Researchers institutes (`?type=orgs` for organizations) with the partner application form (`#register`) |
| `news.html` | News, awards, research programs and events (`?tab=awards#nominate` for nominations) |
| `event.html` | Event detail with programme and registration |
| `article.html` | News article (`?id=` picks the story) |
| `tourism.html` | Enlightening the Tourism: places, country profiles, hotels / motels / restaurants |
| `profile.html` | Researcher profile (`?tab=settings` for account settings, `?r=050-3` for a globe researcher) |
| `styleguide.html` | Logo, color, type, components, icons |
| `admin.html` | Admin dashboard and analytics (KPIs, approvals inbox, quick create, charts, activity) |
| `admin-content.html` | News / Awards / Research Programs / Events editor (`?type=news\|awards\|programs\|events`) |
| `admin-cms.html` | Website CMS: homepage sections and hero, pages, navigation and footer, media |
| `admin-tourism.html` | Tourism: country profiles, tourist places, hotels and motels, restaurants |
| `admin-directory.html` | Research institutes (`?type=orgs` for associate organizations): approval queue and form |
| `admin-publications.html` | Publications: admin-controlled publishing, publication ID, DOI, reviewers |
| `admin-workflow.html` | Review workflow configuration (8 stages, SLAs, blind review, assignment rules) |
| `admin-subjects.html` | Dynamic subject management |
| `admin-users.html` | User management and verification |
| `admin-council.html` | Positions and designations, Global Research Council members |
| `admin-roles.html` | Roles and permissions matrix (RBAC) |
| `admin-finance.html` | Donations and campaigns (`?tab=fees` for payments and fees) |
| `admin-audit.html` | Audit logs |
| `admin-settings.html` | Settings: general, security, email, integrations, data and privacy |

## Structure
- `assets/css/tokens.css` — design tokens (same values as the Figma "RF Tokens" variables)
- `assets/css/styles.css` — shared components and responsive rules
- `assets/css/admin.css` — admin panel components (forms, switches, editor, tables, charts, save bar)
- `assets/js/main.js` — shared nav / footer / mobile menu, admin sidebar and top bar, generative globe, tabs and small interactions
- `assets/js/globe-d3.js` — interactive globe for `index.html` (loads D3 7.9.0, topojson-client 3.1.0 and world-atlas 2.0.2 countries-110m from CDN; if they can't load, the static globe stays)
- `assets/js/roles.js` — the positions people can apply for (shared by `apply.html` and `auth.html`)
- `assets/js/council.js` — Members, Global Research Council and the editors panel. Names, subjects, photos (`assets/img/council/`) and biographies come word for word from the live researchfloor.com Board of Research and Editors pages; the short role, facts and areas on each profile are taken from the same biographies
- `assets/js/researchers-sample.js` — fictional sample researchers by country for the globe (swap for an API response in production)
- `assets/docs/` — sample PDFs the demo links to (paper, anonymised manuscript, certificate, research guidelines)
- `assets/js/icons.js` — Lucide icons v0.460.0 (ISC licence) as an inline sprite
- `assets/img/` — AI-generated concept photos (Figma AI) and hub thumbnails

All statistics, paper titles, authors and dates are sample content. Council members (previously Board of Research) and editors are taken from
the current researchfloor.com; Mission and Vision use the polished wording from the specification.


## Demo behaviour
Every link opens a page or section. Actions that need a server (sending a message, publishing, exporting) show their real outcome on the page or a short confirmation toast; nothing is stored. All people, institutions and numbers are fictional sample data.
