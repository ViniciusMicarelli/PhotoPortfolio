# Component architecture

Production components are grouped by responsibility. Keep component-specific
styles beside the component that owns them, and use the `@/` alias for imports
across folders.

```text
components/
├── effects/   # Adapted visual effects and shader-based components
├── gallery/   # Portfolio browsing, collections, and image presentation
├── layout/    # Site-wide navigation and cursor behavior
├── motion/    # Reusable GSAP reveal primitives
├── shared/    # Small cross-feature utilities
├── three/     # Three.js camera experience and its lazy-loading boundary
└── ui/        # Generic design-system primitives managed by shadcn
```

Guidelines:

- Put app-ready code here; keep unreviewed source material in `component-drop/`.
- Prefer a feature folder when a component owns CSS, assets, or helper modules.
- Preserve lazy imports for WebGL-heavy effects.
- Do not import from `component-drop/` in production code.
- Keep localized portfolio copy in `src/content/portfolio.ts`.
