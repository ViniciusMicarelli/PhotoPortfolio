# Adriana Freitas — PhotoPortfolio

An animated, bilingual photography portfolio created to celebrate a personal way of
seeing light, people, and everyday stories.

## Experience

- Portuguese-first content at `/` and `/pt`, with English at `/en`.
- Adaptive focus cursor that changes contrast across light and dark chapters.
- Accessible GSAP title, reveal, parallax, timeline, and native sticky-stack motion.
- Lazy, compressed Three.js camera with scroll travel, pointer response, and drag rotation.
- Contact-sheet gallery with keyboard lightbox, MorphSlider sequence, film strip,
  HalftoneReveal darkroom, and a restrained MetaBalls atmosphere.
- Touch, mobile, reduced-motion, and no-WebGL fallbacks.
- Branded 1200×630 social-preview card and localized sharing metadata.

## Development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Project structure

```text
PhotoPortfolio/
├── component-drop/       # Inbox and preserved raw source material
├── docs/                 # Brand, design, animation, and component decisions
├── public/               # Static public metadata assets
├── scripts/              # One-off asset conversion tools
└── src/
    ├── assets/           # Optimized assets used by the app
    ├── components/
    │   ├── effects/      # Visual effects and shaders
    │   ├── gallery/      # Portfolio and image presentation
    │   ├── layout/       # Header and adaptive cursor
    │   ├── motion/       # Reusable GSAP primitives
    │   ├── shared/       # Cross-feature utilities
    │   ├── three/        # Lazy Three.js camera experience
    │   └── ui/           # Generic shadcn primitives
    ├── content/          # Portuguese/English content model
    ├── hooks/            # Shared React hooks
    └── lib/              # Framework-agnostic utilities
```

## Content

Localized content and temporary Unsplash images live in
`src/content/portfolio.ts`. Adriana Freitas and her Instagram profile are now wired
into the identity; replace the biography, remaining contact information, and photo
URLs there when her final material is available.

The original component inbox remains in `component-drop/`. Production components live
in `src/components/`; see `src/components/README.md` for placement rules.

## Design documentation

- `docs/BRAND_AND_EXPERIENCE_REFACTOR_PLAN.md`
- `docs/FINAL_DESIGN_BLUEPRINT.md`
- `docs/ANIMATION_REFACTOR_PLAN.md`
