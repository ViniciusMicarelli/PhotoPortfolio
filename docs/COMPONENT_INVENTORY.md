# Component inventory and integration map

## Current state

All 11 original React component sources remain preserved in
`component-drop/components/` as reference material. The selected, adapted
production components and their CSS are organized by responsibility under
`src/components/`: effects, gallery, layout, motion, shared utilities, Three.js,
and generic UI primitives.

Runtime dependencies are declared in `package.json`: GSAP, Motion, OGL, and
Three.js. Production code does not import from `component-drop/`; optimized
camera assets now live under `src/assets/models/camera/`.

## Recommended portfolio roles

| Component | Portfolio role | Integration notes |
|---|---|---|
| `GooeyNav` | Compact desktop navigation | Adapt labels to Work, About, Journal, and Contact. Provide a simpler mobile menu. |
| `MorphSlider` | Featured stories / signature photographs | Best centerpiece for 3–5 carefully selected images. Use local optimized assets rather than remote demo URLs. |
| `ScrollStack` | Story collections | Each card can introduce one photographic chapter. Its nested scrolling needs testing before use on mobile. |
| `HalftoneReveal` | One editorial interactive moment | Use for a before/after, process image, or creative experiment; not for the primary gallery. |
| `ProfileCard` | About-the-photographer portrait | Restyle away from a developer/profile-card aesthetic and use her real portrait, name, specialty, and contact action. |
| `TrueFocus` | Short section statement | Keep the phrase brief and ensure the final text remains readable without animation. |
| `BorderGlow` | Contact invitation or journal feature | Use a warm, restrained palette sampled from the photographs. |
| `TargetCursor` | Desktop-only interaction accent | Enable only for fine pointers; preserve the native cursor on touch, reduced-motion, and accessibility contexts. |
| `ShapeBlur` | Hero ambient layer candidate | Choose this or another shader for the opening frame, not every shader at once. |
| `MetaBalls` | Playful journal/experiments background candidate | Better suited to the creative-journal area than the main portfolio. |
| `MoltenMetal` | Dramatic transition/background candidate | Reserve for a single high-impact section if it complements the final photography. |

## Composition rule

The first version should use `GooeyNav`, `MorphSlider`, `ScrollStack`, an adapted
`ProfileCard`, and at most one shader effect above the fold. `TargetCursor`,
`HalftoneReveal`, `TrueFocus`, and `BorderGlow` can add focused moments later.
`ShapeBlur`, `MetaBalls`, and `MoltenMetal` should be treated as alternatives,
not simultaneous full-page layers.

## Technical guardrails

- Load WebGL-heavy sections lazily and pause rendering when off-screen.
- Cap device pixel ratio on high-density displays rather than passing an
  unbounded `window.devicePixelRatio`.
- Provide static-image fallbacks when WebGL is unavailable.
- Honor `prefers-reduced-motion` across GSAP, Motion, Lenis, and CSS animation.
- Avoid accessing `window` during module evaluation so future prerendering or
  server rendering remains possible.
- Verify keyboard navigation, focus visibility, touch gestures, and nested
  scrolling before shipping.
- Use local, responsive image assets with meaningful alternative text.

## Content needed before implementation

- Photographer's public name or brand name.
- One short biography and one sentence describing her photographic point of view.
- Contact and social links.
- 12–20 launch photographs, including one hero image and one portrait of her.
- Preferred collection names, or enough photographs to infer them together.
