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

Import the repository root into Vercel with `main` as the production branch. The build settings are in `vercel.json`. The website needs no runtime secrets.
