# MoveSmart frontend (React + Tailwind CSS)

Built from the Figma prototype `apqarfJWM1nrnO4iwGIdH8` — **55 screens**: public tracking (P0–P5), dispatcher (D0–D11),
administrator & account (A0–A16), and driver mobile (M0–M18).

## Run
```bash
npm install
npm run dev      # http://localhost:5173  (starts on the sign-in screen)
npm run build
```

## Run with the backend

Start MySQL, apply `../MoveSmart.sql`, then apply `../BACKEND/seed.sql`. Configure `BACKEND/.env` from
`BACKEND/.env.example` with your database credentials and JWT secrets. In separate terminals, run
`npm install && npm run dev` from `BACKEND`, then `npm install && npm run dev` from `Frontend`.
Vite forwards `/api` requests to `http://localhost:3000`, so the browser talks to the API without a
separate frontend API setting. The staff sign-in, public parcel tracking, dispatcher overview,
shipment search, and parcel registration screens use live API data. Other prototype screens remain
available for navigation and are still demonstrations.

## How it works
- `src/screens/<CODE>.jsx` — one component per Figma frame, positioned exactly as in the design (1440×1000 desktop, 390×844 mobile).
- Every Figma `Go:XX` link is a real button that navigates to screen `XX` (hash routes, e.g. `/#/D1`). Sign-in, sidebars, bottom nav and
  all prototype links work; the active sidebar / bottom-nav item is highlighted per screen.
- `src/ui.jsx` — `B` (frame/button), `T` (text), `I` (input field), plus the navigation context.
- `src/App.jsx` — hash router and a `Stage` that scales the artboard to fit the window.
- `tailwind.config.js` — the Figma color palette as named tokens (`navy`, `brand`, `ink`, `muted`, `line`, `ok`, `bad`, …).
- `tools/generate_screens.py` — regenerates `src/screens/*` from `tools/figma-metadata.json`.

## Known limitations (please read)
1. **Truncated text** — Figma shortens long text-layer names. Full copy was restored for the strings I could fetch; the rest end in “…”.
   See `TRUNCATED_TEXT.md` for the node ids.
2. **Text and styles were derived from the Figma structure.** Exact colors/sizes were read from the real Figma code for 5 screens
   (A11, D1, D6, P0, M0). The other screens use the same palette, but fills/text colors were assigned by naming rules, and a few
   layer names are stale versus the displayed text (found in M0, fixed via `BYID` in the generator). Re-check unverified screens against Figma.
3. The API-connected workflows require a running MySQL database and configured backend. The remaining Figma screens are static demonstrations.
