# Blond — product and architecture brief

Status: Next.js foundation implemented and verified locally; CMS, booking-provider onboarding, CI/CD, and production deployment remain pending.
Prepared 4 October 2026. Confirmed: Albania, English first, owner Silvana Llane, appointments currently arranged through Instagram DMs or phone calls. Confirm city/address, staff, services, product affiliations, and budget before launch.

## Product direction

Build a mobile-first salon website with a calm editorial style: warm ivory, dark brown typography, subtle gold accents, generous space, and authentic salon photography. The primary action is booking an appointment. Avoid stock portraits presented as staff, fabricated testimonials, invented prices, and unverified product partnerships.

| Page | Purpose |
| --- | --- |
| Home | Introduce Blond, show approved salon/work photography, explain services, provide a prominent booking action |
| Services | Owner-approved categories, descriptions, starting prices when appropriate, and links into the booking provider |
| Products | Confirmed brands and products, salon recommendations, external purchase links where authorized |
| Our people | Owner's story and real staff profiles with specialties and approved portraits |
| Visit | Verified address, directions link, telephone, opening hours, and Instagram |
| Booking | Direct link to the salon's own provider listing; contact fallback if online booking is unavailable |

Use normal links and real page URLs for navigation, not a JavaScript-only tab interface. Include accessible controls, keyboard focus, reduced-motion support, image descriptions, and layouts that work on small phones. Load a maps link and Instagram link rather than automatically loading third-party embeds at launch.

User-confirmed business facts: Blond is a women's salon in Albania; the owner is Silvana Llane; Instagram is `sallon_blond`; appointments are arranged through Instagram DMs or calls. The site should use English first, with Albanian a possible future addition. Staff names and product affiliations will be provided later. The Instagram page itself could not be independently read during research. Do not infer a city, telephone number, address, biography, or specialties.

## Recommended production stack

- Next.js App Router with TypeScript for server-rendered pages and a small server integration layer.
- CSS for a bespoke visual design; introduce component dependencies only when useful.
- Sanity for structured website content and its authenticated content editor. Confirm the selected plan supports the desired editor permissions before committing to it.
- A salon booking service as the sole system for appointment availability, staff calendars, customer records, reminders, cancellations, and any deposits.
- Managed hosting, with Vercel as the default production recommendation for standard Next.js.
- GitHub for source control; required checks and a production deployment from the protected main branch.
- Optional Cloudflare DNS for the domain. An additional reverse proxy is not required for this initial architecture.

Sites was considered for an initial private preview. No Site has been created or published. Its hosted runtime uses Cloudflare Workers and the supplied Vinext tooling; that is a distinct deployment option, not an additional layer in the Vercel architecture below.

```mermaid
flowchart TD
    Customer[Customer on phone or desktop] --> Site[Blond website · Next.js on managed hosting]
    Site -->|Server reads published content| CMS[Sanity content and images]
    Site -->|Book appointment · direct navigation| Booking[Salon booking platform]
    Site -->|Approved external product link| Retailer[Affiliated brand or retailer]
    Owner[Salon owner] -->|Edit website content| Studio[Authenticated Sanity editor]
    Studio --> CMS
    Owner -->|Manage availability and appointments| Booking
    Booking -->|Provider-managed confirmations and reminders| Customer
```

This is a full-stack architecture with managed backends. It does not require a separately maintained Express API, SQL database, or custom authentication system. Appointment details do not pass through the website's database. Sanity stores marketing content; the booking provider stores appointments and customer data.

Read only published CMS documents on the public site. Keep preview credentials and write tokens on the server. Use a modest revalidation interval for content updates initially. Add signed webhook invalidation only if immediate publication becomes important. Do not make the provider API a dependency for rendering the homepage.

## Booking decision

For the initial draft, use a clearly labelled Instagram enquiry link: no booking platform exists yet, and the phone number has not been supplied. Explain that an enquiry is not a confirmed appointment. After the provider is chosen and configured, use a prominent direct booking link in the header, service pages, and mobile layout. It must point to Blond's verified booking listing, never the provider's generic homepage. Use the same listing from Instagram. If the owner already has a satisfactory booking system, retain it.

Fresha is a candidate, not a selected or configured vendor. Fresha lists salons in Albania, which supports shortlisting it. Eligibility for this particular business, local payment settlement if needed, and suitable pricing still need verification before selecting it. It documents direct booking links, including links for particular services or team members. Evaluate the provider against the salon's country, supported language/currency, staff calendars, treatment processing times, reminder costs, cancellation policy, deposit support, data export, and total ongoing fees. Distinguish direct-booking charges, marketplace acquisition charges, payment fees, SMS fees, and subscription fees. Do not assume it is free.

An official embedded widget can be a later enhancement if supported. Test it on mobile, keyboard navigation, and browser privacy settings; retain a direct-link fallback. A generic iframe can break provider sign-in/payment flows or be blocked entirely. Do not build a second calendar or sync appointments into the marketing CMS.

Do not replace a booking system with a contact form that implies a confirmed appointment. If no provider is configured, show an honest contact action instead of fake available time slots.

## Owner administration and account ownership

The owner should own the domain, business subscriptions, booking account, and recovery methods. Use her business email for ownership and invite the developer separately. This makes the gift transferable and maintainable.

| Person | Day-to-day access |
| --- | --- |
| Owner | Website content editor and full booking/business management; retains recovery and account ownership |
| Staff | Their relevant booking functions; website editing only if needed |
| Developer | Source, deployment configuration, technical administration; no unnecessary access to client records |
| Visitor | Published website content and the provider's booking flow |

Editable website fields should include the story, team profiles, service summaries, opening hours, photos, products, and booking link. Do not let ordinary content edits change executable code, application secrets, or hosting settings. Enforce permissions in the CMS and booking platform, not by hiding buttons in the browser. Enable multifactor authentication where supported.

Sanity currently documents Editor access on Growth and Enterprise rather than Free. Include this in the budget discussion; do not promise a restricted editor account on the free plan.

## Infrastructure decisions

| Item | Initial decision | Reason |
| --- | --- | --- |
| Cloudflare | Optional DNS; no extra proxy initially | Managed hosting already handles delivery and TLS. Cloudflare can also be an alternative hosting platform, but is not a prerequisite. |
| Docker | Skip for managed deployment | A container packages the application; it does not operate a server, renew certificates, provide backups, or monitor availability. |
| CI/CD | Yes, small and automatic | Check each change, review a preview, and deploy approved code consistently. |
| Redis | No | No custom booking locks, shared sessions, queue, or high-load cache is required. |
| Separate SQL database | No | Marketing content belongs in the CMS; appointments belong in the booking provider. |
| Customer accounts on Blond | No | Let the provider handle any customer sign-in its booking flow needs. |
| Product checkout | No | The requested product page is for recommendations/affiliations, not inventory, shipping, and order management. |

If custom booking later becomes a business requirement, revisit the architecture deliberately: a relational database with transactional conflict prevention, timezone-aware calendars, idempotent webhooks, payment integration, cancellation/refund handling, reminder delivery, and recovery procedures. Redis would only be added for a demonstrated need; it is not the appointment source of truth.

## Delivery workflow

```mermaid
flowchart LR
    Change[Code change] --> PR[Pull request]
    PR --> Checks[Type checks · build · essential flow tests]
    PR --> Preview[Private review deployment]
    Checks --> Review[Review changes]
    Preview --> Review
    Review --> Merge[Merge to protected main]
    Merge --> Deploy[Production deployment]
    Deploy --> Verify[Check booking link and key pages]
```

Require the checks before merging. Keep the lockfile committed and use reproducible installs. Test the booking destination, CMS published-only behavior, missing-content handling, mobile navigation, and key page accessibility. Keep secrets in the hosting provider's environment settings. Preview and production must have explicit configuration and previews should not be search-indexed. Website rollback does not roll back independent CMS edits; maintain content history/exports as well.

The owner can publish routine content updates without a code deployment. Give her a short handover guide and test one real edit together. Plan periodic dependency updates, uptime checks, content exports, and booking-provider export/recovery procedures.

## Launch information and acceptance

Remaining business inputs: city/address, staff details and approved owner biography, service list and approved prices, hours/contact details, approved imagery, actual product partnerships and destination URLs, existing booking workflow, domain preference, and a monthly operating budget.

Before public launch, confirm the provider and account ownership, complete an end-to-end test booking and cancellation using its supported process, check fees in the applicable region, verify mobile and keyboard usability, and confirm product links and business details. Prepare privacy/business information appropriate to the confirmed jurisdiction and actual vendors; do not generate jurisdiction-specific legal claims from an assumed location. Disclose commercial product relationships when applicable and configure analytics/consent only after choosing what the site actually needs.

## Current workspace status

The Next.js 16.4.0 / React 19.3.0 application is implemented in `src/`, with four pages, shared components, configurable server-side booking-link selection, and an Instagram fallback. Node.js 24.21.0 and npm 11.19.0 are installed, and project dependencies are local with a committed-ready lockfile. Build, lint, type checking, three booking tests, and local page/404 HTTP checks passed on 8 October 2026. Browser QA was skipped after the user declined the browser-control integration. See README.md for dependency advisory details.

Content currently comes from local code; Sanity is not connected, authenticated content editing is not implemented, and no booking provider account has been configured. The GitHub pipeline and production deployment are still pending. The original visual draft remains in `prototype/`.

## Primary references

- [Next.js installation](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js deployment options](https://nextjs.org/docs/app/getting-started/deploying)
- [Vercel Git deployments and previews](https://vercel.com/docs/git)
- [Cloudflare DNS and proxy behavior](https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/)
- [Cloudflare's Next.js deployment guidance](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
- [Sanity roles and plan availability](https://www.sanity.io/docs/user-guides/roles)
- [Fresha direct booking links](https://www.fresha.com/help-center/academy/get-booked-online/accept-online-bookings/lessons/100349)
- [Fresha salon listings in Albania](https://www.fresha.com/lp/en/bt/hair-salons/in/albania)
- [Fresha business capabilities](https://www.fresha.com/for-business)
