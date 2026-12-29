# Prince Gupta · Delhi portfolio

A React and TypeScript portfolio built with Vite and Tailwind CSS. GSAP ScrollTrigger drives the Metro ride and ink drawings. The crane uses a GSAP timeline and CSS 3D transforms to reveal each project.

## Development

Use Node.js 24 and npm. From the repository root, run `npm ci` followed by `npm run dev`.

- `npm run typecheck` checks TypeScript without emitting files.
- `npm run build` type-checks the app and builds the deployable site in `dist/`. Run `npm run preview` to check it locally.
- `npm run standalone` creates `dist/standalone/index.html` with the images, fonts and scripts embedded. External project and social links require internet access.

## Editing

- `src/Scenes.tsx` contains the illustrations, biography, work history and contact information.
- `src/Projects.tsx` contains the project data and crane timeline.
- `src/Header.tsx` manages navigation. The journey and scroll effects live in `src/journey.ts`.
- Tailwind utilities handle layout. `src/style.css` defines the artwork, typography and responsive scene dimensions.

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
