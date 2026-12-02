# Career Sprint

- `tracker.html` — progress tracker (overview, daily habits, roadmap, DSA log, work stories, job pipeline). Open in any browser. Data is stored in that browser's local storage, so use the same browser each time.
- `CLAUDE.md` — context for Claude Code so it coaches you instead of writing everything for you.

## Use in Claude Code
1. Put this folder anywhere, e.g. `~/career-sprint`.
2. Run `claude` inside it. It reads CLAUDE.md automatically.
3. To change the tracker UI, ask Claude Code to edit `tracker.html`.

## Persistent saving (standalone, no Snaphomz backend)
Run `./start.ps1` (or `node server.js`) and open http://localhost:4000. Data saves to `data/progress.json`
with a daily backup in `data/backups/`. `data/` is git-ignored. To keep it across PCs, put the folder in OneDrive.

## Cloud sync with Supabase + Vercel
1. Run `supabase.sql` in the Supabase SQL editor. In Auth > URL Configuration set Site URL to your Vercel URL.
2. In Vercel, import this folder and set env vars `SUPABASE_URL` and `SUPABASE_ANON_KEY` (never the service_role key).
3. Deploy. Open the URL, enter your email, click the magic link. The label shows "Saved to cloud".
Local test: copy `.env.example` values into a `config.js` containing `window.CS_CONFIG={url:"...",anonKey:"..."};` and run `node server.js`.
