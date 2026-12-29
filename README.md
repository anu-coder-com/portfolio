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

The build has no runtime credentials. Do not bundle access tokens or private contact information.
