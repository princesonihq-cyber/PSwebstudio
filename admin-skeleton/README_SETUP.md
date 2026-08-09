# Admin skeleton Next.js app for PSwebstudio

## Setup

1. Copy `.env.example` to `.env.local` and fill the values. Do NOT commit the real keys to Git.
2. Create the required tables in Supabase using `migrations/create_tables.sql` (Supabase SQL editor or psql).
3. In Supabase -> Authentication -> Users, create your admin user or use the script below.
4. Run locally:
   - npm install
   - npm run dev

## Environment variables (see `.env.example`)

- SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- NEXT_PUBLIC_VERCEL_URL (optional)
- ADMIN_SIGNUP_SECRET (optional for scripted admin creation)

## Creating the first admin user (recommended via Supabase Auth)

1. Go to Supabase Dashboard -> Authentication -> Users -> New user -> set email/password.
2. Optionally insert a row into `admin_users` mapping the user_id to `role='admin'`.

Example SQL to add mapping (replace <UID> with the user id from Supabase users table):

```sql
INSERT INTO admin_users (user_id, email, role, created_at)
VALUES ('<UID>', 'you@example.com', 'admin', now());
```

## Notes
- This skeleton uses server-side calls to Supabase using the service role key for secure inserts. Keep that key server-side only.
- For production, configure Supabase Auth and validate sessions on the server (see README instructions in this repo).
