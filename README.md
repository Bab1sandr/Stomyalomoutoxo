# STOMYALOMOUTO'XO!
1. Supabase (supabase.com): create a project, run `supabase/schema.sql` in the SQL Editor. Copy the Project URL and anon key from Settings > API.
2. Cloudflare (dash.cloudflare.com): enable Stream (paid). Copy the Account ID; create an API token with Account > Stream > Edit. The customer code is the part after `customer-` in any Stream embed URL.
3. `cp .env.example .env.local`, fill it in, then `npm install && npm run dev`.
4. Sign up at /login, then in the SQL Editor: `update profiles set role='admin' where email='you@example.com';`
5. Open /admin, upload your logo, then your first episode.
6. Deploy: push to GitHub, import in Vercel, add the same variables. Set your Vercel address as Site URL in Supabase Auth settings.
