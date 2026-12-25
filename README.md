# My Conference Secure Upgrade

Development scaffold for a private-meeting workflow:
- Supabase SSR authentication
- Profile roles and admin gate
- Meeting creation through server route
- Email-bound, expiring invitation tokens (hashed at rest)
- Server-side invitation validation
- Optional Jitsi JWT generation (requires a Jitsi deployment configured for JWT auth)
- Responsive browser UI

## Not production-ready
The starter does not include automated invitation email delivery, complete admin CRUD, rate limiting, audit logs, abuse controls, or a tested 100-participant deployment. Public `meet.jit.si` does not enforce this application's invite policy. Configure a private/managed Jitsi JWT deployment before confidential meetings.

See `README_SI.md` for browser-only GitHub/Supabase/Vercel deployment steps and first-admin setup.

## Environment
See `.env.example`. `SUPABASE_SERVICE_ROLE_KEY`, `JITSI_APP_SECRET`, and `JITSI_APP_ID` are server-only secrets. Never prefix them with `NEXT_PUBLIC_`.

## Supabase
Run `supabase/schema.sql` once in the Supabase SQL Editor. After registering the first account, promote its profile to admin using the SQL comment at the bottom of the schema.
