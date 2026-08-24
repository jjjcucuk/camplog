# CampLog — deployed app

This repository hosts the **CampLog** campsite reservation system (Green Bay Campsite)
as a static site via GitHub Pages. Data + login are handled by Supabase.

- `index.html` — app shell (loads the parts below)
- `styles.css` — styles
- `app1.js`, `app2.js`, `app3.js` — application code

Security: the Supabase publishable key here is safe to be public. All data access is
protected by Supabase Auth + Row-Level Security restricted to an allowlist of family
emails, so nothing is readable without an authorised login.
