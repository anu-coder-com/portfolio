# Prince Gupta · Delhi portfolio

A single-page portfolio with layered Delhi illustrations, GSAP ScrollTrigger, SVG ink drawings and a CSS 3D project crane.

Use Node.js 24 and npm. From the repository root, run `npm ci` followed by `npm run dev`.

- `npm run build` produces the deployable site in `dist/`. Run `npm run preview` to check it.
- `npm run standalone` creates `dist/standalone/index.html` with the images, fonts and scripts embedded. Open it in a browser. External project and social links require internet access.

Edit the biography, project links and experience in `index.html`. The scene and responsive layout are in `src/style.css`. The animation timelines and controls are in `src/main.js`.

Check mobile navigation, scroll the Metro out of view, switch between Kairo and Sparq, and check the project links with reduced motion enabled. All project buttons support keyboard activation.
