# Tymur Abbasov · Engineering portfolio

An English portfolio for senior full-stack and applied AI work. Built with React, TypeScript and Vite. The interactive examples use synthetic data, with no request to a customer system or external AI service.

## Local development

Use Node.js 24 and npm 11. Run `npm ci`, then `npm run dev`. Use `npm run lint` and `npm run build` before shipping. The static export is in `dist/`. The production preview is restricted to the owner.

## Structure

- `src/data/contact.ts` holds the approved LinkedIn and GitHub URLs. Keep private contact details out of source, examples and generated output.
- `src/components/sections/Projects.tsx` contains the ITCP CRM lifecycle and Bright Mind comparison examples. These examples only change local UI state.
- `src/components/three/knot.ts` projects a parametric 3D trefoil onto Canvas. Motion pauses off screen and on hidden tabs. Visitors can pause it, and reduced motion starts it paused.
- `src/portfolio.css` provides the responsive layout and uses locally bundled Inter and Space Grotesk fonts.

## Regression checklist

Check the home, work, experience, stack and contact links with the keyboard. Test navigation at narrow widths, Escape, reduced motion, both project controls, and both professional profile links. Keep contact details available even when animation is disabled. Compare document width with the viewport at phone, tablet and desktop sizes.

The earlier experimental campus design remains a separate GitHub branch. Preview deployment never implies permission to open the site to the public.
