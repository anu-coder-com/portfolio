# Prince Gupta · Delhi by Metro

React, TypeScript, Tailwind CSS and Vite power this illustrated tour. GSAP controls the camera, train and crane. Matter.js handles the skills and awards. A lazy-loaded Three.js module renders the shipping containers and Metro pass on demand.

## Development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`.

- `npm run typecheck` checks the application without emitting files.
- `npm run build` type-checks the app and builds the site in `dist/`. Run `npm run preview` to serve it locally.
- `npm run standalone` produces `dist/standalone/index.html` with fonts, artwork, frame sheets, résumé and scripts embedded. External project and social links require internet access.

## Editing the ride

- `src/Scenes.tsx` contains the home, work, awards and contact scenes. The route map opens from the New Delhi label. `src/journey.ts` sets up scroll effects outside the station.
- `src/Station.tsx` controls the Hauz Khas crowd, platform and doors. Scrub the scene in either direction or use the boarding buttons. Reduced-motion mode places the platform and skills one after the other.
- `scripts/arrival.mjs` renders a 24 fps train film with FFmpeg, then splits it into six WebP sheets of eight frames each. Run `node scripts/arrival.mjs` from the project root to regenerate them. The sheets are committed so ordinary builds do not require FFmpeg.
- `src/Toys.tsx` runs the physics playgrounds and hanging handle. Drag objects with a pointer or activate them with the keyboard. Reset restores the original arrangement.
- `src/Projects.tsx` holds the six projects and crane controls. Click any container or focus a control and use the left and right arrows to aim and the down arrow to lift. Inspect 3D opens a rotatable model and a three-step walkthrough. Escape closes it.
- `src/Model.tsx` loads the WebGL renderer from `src/renderModel.ts` near the viewport and provides a text fallback.
- `src/Sound.tsx` synthesizes short cues with Web Audio and uses browser speech synthesis for the optional station announcement. Sound starts off. The header displays cue captions even when muted.
- `src/style.css` and `src/ride.css` hold the illustration and layout rules. The public version of the résumé is in `src/resume.pdf`.

Check mobile navigation, scroll the Metro out of view, switch between Kairo and Sparq, and check the project links with reduced motion enabled. The project buttons support keyboard activation.

## Deployment

Import the repository root into Vercel with `main` as the production branch. The build settings are in `vercel.json`. The portfolio uses a public Supabase client key. See the wallet settings below.

## Wallet

The navbar opens `/wallet`. The homepage stays at `/`. Edit public card details and the downloaded contact in `src/Wallet.tsx`. Project links come from `src/Projects.tsx`. The built-in portfolio cards are public.

The Vercel rewrite serves direct links such as `/wallet?card=github`. QR codes and NFC records use the current origin, so share from the public HTTPS site. Test writing with Chrome on a compatible Android device and a writable NDEF tag. Other browsers offer the URL for use with a tag-writing app. The standalone file uses `#wallet` and omits public sharing when opened offline.

### Supabase accounts

`/wallet?studio=1` uses Supabase Auth email links. Enable the email provider and signups, set the Site URL to the hosted portfolio origin and allow the exact redirect URL `https://YOUR-DOMAIN/wallet?studio=1` in Authentication → URL Configuration. For development, allow `http://localhost:5173/wallet?studio=1`. Open links in the requesting browser for PKCE. Configure a production SMTP sender before opening registration to visitors. Supabase's built-in mailer restricts delivery to project team addresses.

The project URL and publishable key in `src/walletData.ts` are public browser configuration. To use another project, override both `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` at build time and apply the SQL migration from `supabase/migrations` to that project. Keep the private schema out of the exposed API schemas. Never use a secret or service-role key in Vite.

Each account can save one wallet with up to 12 ordered cards. The table uses owner-only row-level security. Public pages at `/wallet?user=USERNAME` read the filtered result of `read_identity_wallet`. To check privacy, save two cards, mark one public, and publish the wallet. Open the link in a private browser and verify only the public card appears. Unpublish and refresh the private window to verify the wallet disappears.
