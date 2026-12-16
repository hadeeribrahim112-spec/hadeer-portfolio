# Hadeer Ibrahim Portfolio — Cloud CMS

## What is included
- Responsive Arabic/English portfolio website.
- Private email/password admin login (Supabase Auth).
- Cloud projects database (Supabase Postgres).
- Project CRUD and image uploads (Supabase Storage).
- Editable contact links and homepage statistics saved online.
- Added About Hadeer, Numbers, Services, Portfolio, Work Process, Design-to-Print video, Partners, Client Reviews and Contact sections.
- The design-to-print video can be connected from Dashboard → Site settings using a public video URL.
- Public visitors can view portfolio projects; only authenticated users can edit content.

## One-time setup
1. Create a Supabase project at https://supabase.com/.
2. In Supabase, open **SQL Editor**, create a query, paste all of `supabase-setup.sql`, and run it.
3. In Supabase **Project Settings → API**, copy the Project URL and the publishable/anon key.
4. In this folder, make a copy of `.env.example` named `.env` and fill in:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY` (publishable/anon key only).
5. In Supabase **Authentication → Users**, add your own user with your email and a strong password. Disable public sign-ups in **Authentication → Settings** after creating your account.
6. Install and run the site:
   ```bash
   npm install
   npm run dev
   ```
7. Click **لوحة التحكم** on the website and sign in with the account you created.

## Publish
Deploy this Vite project to a static host (for example Vercel or Netlify). Add the same two `VITE_SUPABASE_*` environment variables in the hosting dashboard, then redeploy. The database and uploaded images remain in Supabase, so changes made in the dashboard appear on the public website without rebuilding it.

## Security notes
- Never put a Supabase `service_role` key in this project or in a browser environment variable.
- Only use the project URL and publishable/anon key in `.env`.
- Keep public sign-ups disabled so visitors cannot create accounts.
- The SQL policies allow public read access and require an authenticated Supabase user for changes.

## Current editable areas
- Projects: bilingual title/category/description, year, type, featured flag, color and uploaded image.
- Contact: WhatsApp, email, Instagram and Facebook links.
- About and service copy, homepage statistics, and the design-to-print video URL.
- Partner portraits, verified project/page totals and client reviews are currently visual placeholders until the real photos, figures and testimonials are supplied.
