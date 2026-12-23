# Sheridan commercial printer repair — Next.js project
Single marketing landing page plus privacy, terms and thank-you utility routes. A private admin area lets the site owner edit public copy and view repair enquiries. Original illustrative repair photographs, locally hosted Manrope and Inter fonts, Tailwind CSS and Lucide icons.

## Development
Use Node.js 24.x locally and on the host.
```sh
npm ci
npm run dev
npm run test
npm run build
npm start
```
Open http://localhost:3000. With Neon configured, the form saves valid requests to the database and they appear under Leads in the admin.

## GitHub and hosting

Copy `.env.example` to `.env.local` if you do not already have a local configuration. Commit `.env.example` and `package-lock.json` with the code. Git ignores `.env.local` and Vercel's local project configuration. Set environment values in the hosting dashboard for each deployment environment.

| Configuration | What to enter |
| --- | --- |
| Business and URL | Confirmed name, `+1` phone number, address, email, service areas separated by `\|`, and the exact HTTPS origin in `NEXT_PUBLIC_SITE_URL` |
| Lead storage and admin | `DATABASE_URL`, `ADMIN_DATABASE_URL`, and a private `ADMIN_ACCESS_KEY` for that environment |
| Optional Turnstile spam protection | Set both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` for the hostname visitors will use, or leave both blank. |
| Optional notifications and analytics | Resend sender, recipient, and API key for email. GTM or GA4 for analytics. |

For **Vercel**, import the GitHub repository, choose the Next.js preset, and use the root containing `package.json`. Use `npm ci` for installation and `npm run build` for the build. Set Production and Preview values separately. The first deployment uses Production settings. `NEXT_PUBLIC_LAUNCH_CONFIRMED` controls the verified business listing and indexing. The form uses the configured Neon branch independently. For form testing, use a test Neon branch and an origin matching `NEXT_PUBLIC_SITE_URL` if it is set. Configure the matching Turnstile hostname if the keys are set. Redeploy after editing environment variables. [Vercel deployment environments](https://vercel.com/docs/deployments/environments)

For **Render**, connect the same GitHub repository to a Node **Web Service**. Use `npm ci --include=dev && npm run build` as the build command and `npm start` as the start command. Add environment variables to the service. If you use a different hostname, set `NEXT_PUBLIC_SITE_URL` and update the allowed Turnstile hostname for that deployment. The API and admin require a running Next.js server. [Deploy a Next.js app on Render](https://render.com/docs/deploy-nextjs-app)

## Admin setup

1. In the Neon branch and database that the website uses, run `db/schema.sql` if `enquiries` does not already exist. Run `db/admin.sql` as a migration owner. It adds the admin tables without changing existing enquiries.
2. Give the public role used by `DATABASE_URL` `SELECT` on `site_content`, in addition to its existing enquiry insert permissions. Give a separate admin role `SELECT` on `enquiries`, `SELECT, INSERT, UPDATE` on `site_content`, and `SELECT, INSERT, DELETE` on `admin_sessions`. Put its connection string in `ADMIN_DATABASE_URL`. Both roles need access to the schema, and both URLs must point to the same Neon branch and database.
3. Generate an owner access key with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Store it securely and set `ADMIN_ACCESS_KEY` to that value in the server environment. In Vercel, set the variables on the intended deployment environment and redeploy. For local development, use `.env.local` and run `npm run dev`. The production admin uses HTTPS cookies.
4. Open `/admin` and enter the access key. **Leads** shows all requests from `enquiries`, newest first. Open a row for the submission details and use **Older submissions** to continue through the history. **Website content** opens the copy editor. Choose a section and click **Publish changes** to apply it to the public page immediately.

Changing `ADMIN_ACCESS_KEY` invalidates existing admin sessions. The admin uses a single owner key. Business identity, phone, email, address, confirmed areas and launch settings are managed through the existing environment configuration. The standalone HTML preview cannot access the admin or save real submissions.

## Vercel deployment checklist (not deployed)
1. Verify the legal business identity, real US phone and address, service capabilities, pricing/quote process, **exclusive B2B eligibility**, nearby service areas, domain, rights to imagery and privacy/service terms. Update the content and FAQ for confirmed services, not just the config. Remove any unsupported equipment or service types. Imagery is illustrative, not an actual employee or facility. Google policy: https://support.google.com/adspolicy/answer/13527027
2. Copy .env.example to .env.local; set business fields, including phone in +1 format, HTTPS canonical URL, and pipe-separated confirmed service areas (e.g. Sheridan, WY|... only if verified). Keep NEXT_PUBLIC_LAUNCH_CONFIRMED=false until all checks pass. The build must be rerun for changed NEXT_PUBLIC variables. Only set true after eligibility and launch approval.
3. Create a dedicated Neon database, run db/schema.sql using a migration owner, then give the app role INSERT and appropriate RETURNING permissions on enquiries and sequence if required. Set DATABASE_URL as a private encrypted environment variable. Follow the admin setup above for lead viewing and content editing. Restrict database access, backup and retention; delete leads according to approved privacy policy.
4. Configure Turnstile for the verified domain; add site key and server secret. If Turnstile is configured, the server verifies the response hostname and requires both keys. The server rejects cross-origin requests, caps payload size and validates the Zod schema. Add Vercel WAF rate limiting for POST /api/enquiry (e.g. 10/minute per IP), abuse alerting, and load tests before accepting live leads. Do not permit test keys in production.
5. Verify sending domain in Resend. Set API key and sender/recipient details. Email contains only lead ID, company, ZIP and equipment; full details stay in Neon. A failed notification does not erase a saved lead; monitor notification failures and check Neon independently. Confirm a durable notification retry process before relying on mail alone.
6. Configure GTM ID OR GA4 ID. If both are supplied GTM takes precedence; configure GA4 in GTM to avoid duplicate events. Optional tags load only with consent; GTM should listen to generate_lead and click_to_call. The former fires after successful saved lead, not on thank-you page view. Call click is not a qualified call; use Google Ads call reporting/qualified conversions separately. Campaign attribution fields are stored on submitted leads from current URL; no personal data is included in dataLayer events. Configure consented conversion tags and actual Google Ads IDs in GTM. Verify policy and privacy with your client.
7. Import repo into Vercel, select Next.js, configure production and preview environment variables separately and deploy privately for QA. Never expose secrets in NEXT_PUBLIC variables. Review draft privacy/terms, validate server form submission, database, email, spam rejection, all responsive widths, mobile call links, GTM preview and accessibility. Run Lighthouse on deployed preview: targets 95+ performance, accessibility and SEO, not yet measured. Before launch inspect robots.txt and sitemap; preview deliberately has noindex and empty sitemap.
8. Change to public access only after explicit owner approval. Google Ads approval is not guaranteed. Do not run ads if the service is actually residential/consumer third-party support.
## Verification
Production compilation and TypeScript checks; Zod tests for valid business requests, consent, consumer rejection, invalid input. Live external integrations require client credentials. The standalone HTML preview is generated from the Next.js prerendered page, with local demo form validation and embedded fonts/images, not a deployment or a backend test.
#   r e p a i r e _ w e b s i t e _ w i t h _ a d m i n  
 