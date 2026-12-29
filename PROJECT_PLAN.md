# PersonalPortfolio — 3D Engineering Portfolio

## Objective
Transform the PersonalPortfolio project into an immersive 3D engineering portfolio for **Tymur Abbasov** (Senior Full-Stack / AI & LLM Systems Engineer), preserving existing working components while fixing bugs and adding 3D zones, modes, and responsive design.

## Current delivery
The main branch prioritizes the fast, accessible recruiting portfolio and two interactive examples. The campus and full WebGL modes below remain experimental. They are outside the current preview.

## Design Identity
- **Palette**: Dark graphite/obsidian (`#05070B`) with electric blue/cyan accents (`#38BDF8`)
- **Typography**: Inter (body) + Space Grotesk (headings)
- **Vibe**: Professional, technical, futuristic but grounded

## 3D Zones
1. **AI Core** — LLM systems, prompt engineering, AI agent architecture
2. **Software Engineering Lab** — Full-stack development, system design
3. **Data Center** — Data pipelines, analytics, ML infrastructure
4. **Command Center** — DevOps, CI/CD, cloud infrastructure
5. **Research Lab** — Publications, experiments, technical writing

## Modes
1. **Cinematic** — Full-screen 3D walkthrough with scroll-driven transitions
2. **Explore** — Interactive 3D scene with clickable zone nodes
3. **Classic** — Traditional scrollable portfolio layout (fallback)

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Bundler | Vite 8 |
| Styling | Tailwind CSS 4 |
| 3D | Three.js via @react-three/fiber, drei, postprocessing |
| Animation | Framer Motion 14, GSAP, Lenis |
| Icons | Lucide React |
| Fonts | Inter + Space Grotesk (variable) |

## Build & Lint
```bash
npm run build   # tsc -b && vite build
npm run lint    # eslint .
npm run dev     # vite
```

## Constraints
- Do **not** fabricate professional experience, metrics, or clients
- Owner update, 29 December 2026. Verified changes may be pushed to GitHub. Deployment is limited to the owner-only preview. No public launch, personal email or phone.
- Maintain this plan and DEVELOPMENT_PROGRESS.md
