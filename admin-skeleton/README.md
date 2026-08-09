# Admin skeleton for PSwebstudio

This directory contains a self-contained Next.js "admin-skeleton" app that implements the requested features (pricing page, contact form, admin panel skeleton, database migrations) using Supabase as the backend.

Important: This is a non-invasive scaffold. It does not change your existing site. You can run and deploy it as a separate app in the same Vercel project (monorepo) or use it as a reference to integrate features into your current site.

What this delivers (skeleton):
- /contact page with the full enquiry form and client-side validation.
- /pricing page with editable package data fetching from the API.
- /admin login and protected dashboard skeleton.
- API endpoint /api/enquiries to persist enquiries into Supabase.
- SQL migration to create required tables in Supabase.
- Admin UI components: HeroHeadingEditor, PricingEditor, SocialLinksEditor (skeletons).
- README with environment variables and first-admin setup instructions.

Security note: Do NOT commit your SUPABASE_SERVICE_ROLE_KEY. Add it to Vercel or your deployment platform as a server-only environment variable.
