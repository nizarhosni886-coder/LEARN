# Security — BAC Master

## Authentication & authorization

- **Supabase Auth** for sign-in; JWT attached to all client requests.
- **Row Level Security (RLS)** on all user data tables — students can only read/write their own rows (`auth.uid() = user_id`).
- **Admin routes** gated client-side (`profile.role === 'admin'`) and server-side via RLS policies on content mutations.
- **Never** commit or expose `SUPABASE_SERVICE_ROLE_KEY` in the frontend. Only `VITE_SUPABASE_ANON_KEY` belongs in `.env`.

## Code execution (Phase H)

| Environment | Isolation |
|-------------|-----------|
| Python | Pyodide WASM in browser — no server execution |
| Web (HTML/CSS/JS) | Sandboxed iframe (`sandbox="allow-scripts"`) |
| PHP | Predict-only in v1 — **no server-side PHP execution** |

Student code is never sent to the main application server for execution.

## Content & AI

- Imported content requires **admin review** before publication (`content_status = approved`).
- AI tutor uses structured context; mock provider avoids leaking answers in demo mode.
- Do not ingest copyrighted BAC PDFs without verified rights — preserve source URLs and attribution.

## Client hardening

- Env validation at startup (`src/lib/env.ts`) — warns if Supabase vars missing.
- Use HTTPS in production (`window.isSecureContext`).
- KaTeX rendering with `trust: false` — no arbitrary HTML in math.

## Checklist before production

- [ ] RLS enabled on all tables (run Supabase advisors)
- [ ] Service role key only in server/CI secrets
- [ ] Email confirmation enabled for auth
- [ ] Admin promotion via SQL, not public signup
- [ ] CORS restricted to your domain in Supabase dashboard
- [ ] Revoke public `EXECUTE` on helper functions (`is_admin`, `handle_new_user`, …) if not needed via RPC
- [ ] Set `search_path` on SQL functions (`resolve_chapter_id`, `resolve_concept_id`)
- [ ] Enable leaked-password protection in Supabase Auth settings
