# Production Architecture

```
src/
  app/          Application shell and Redux store
  components/   Shared UI components grouped by responsibility
  data/         Static catalogue data used by the existing UI
  features/     Redux state grouped by domain
  pages/        Route-level screens
  services/     Frontend-to-backend boundary (Supabase API calls)
  styles/       Global CSS
supabase/
  migrations/   Versioned PostgreSQL schema and RLS policies
```

## Frontend, backend, and database flow

The React frontend calls only the modules in `src/services`. Those services use the Supabase client to communicate with:

- Supabase Auth for account creation, sign-in, session renewal, and sign-out.
- PostgreSQL tables for profiles and bookings.
- Row Level Security policies in the migration so users can only create and access permitted records.

## First-time setup

1. Create a Supabase project.
2. Run `supabase/migrations/20260724000000_initial_schema.sql` in the Supabase SQL Editor.
3. Copy `.env.example` to `.env.local` and add the project URL and anonymous key.
4. In Supabase Auth, configure the site URL and any required redirect URLs for your environment.
5. Run `npm run dev` locally or `npm run build` for deployment.

## Google authentication and email limits

Google login must be enabled in Supabase because it is an identity-provider setting, not a frontend setting:

1. In Google Cloud Console, create OAuth 2.0 web credentials.
2. Add `https://<your-project-ref>.supabase.co/auth/v1/callback` as an authorized redirect URI.
3. In Supabase Dashboard → Authentication → Providers → Google, enable Google and enter the Google client ID and secret.
4. In Supabase Dashboard → Authentication → URL Configuration, add `http://127.0.0.1:3000` (and the production site URL) to Redirect URLs.

Supabase enforces email confirmation and email-send rate limits server-side. To reduce local development friction, use Google login, or configure a custom SMTP provider and the Auth rate limits in the Supabase Dashboard. Do not disable rate limiting in application code.

Never expose a Supabase service-role key in the frontend. The browser uses only `VITE_SUPABASE_ANON_KEY`; database permissions are enforced by RLS.
