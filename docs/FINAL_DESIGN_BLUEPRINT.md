# PhotoPortfolio — design blueprint

> **Current direction:** `docs/BRAND_AND_EXPERIENCE_REFACTOR_PLAN.md` is the
> complete brand, bilingual content, cursor, component, motion, and delivery plan.
> This file remains as the original creative exploration.

> The animation architecture is scheduled for a focused refactor in
> `docs/ANIMATION_REFACTOR_PLAN.md`. That plan replaces the unreliable imported
> ScrollStack engine and standardizes title and directional section motion.

## Concept: Through Her Eyes

The portfolio behaves like entering a photographer's point of view. The visual
language borrows from a camera without imitating a camera interface literally:
focus brackets, depth, contact sheets, light, grain, and carefully timed
reveals. The emotional arc moves from curiosity to discovery to connection.

The effects support one idea: she notices moments other people pass by.

## Creative principles

1. **Photography first.** Every animation must reveal, frame, or connect images.
2. **One spectacle at a time.** Never stack multiple WebGL effects in the same
   viewport.
3. **Editorial pacing.** Alternate dense image sequences with quiet text and
   negative space.
4. **Warm, not technological.** The focus motif feels human and tactile rather
   than like a futuristic HUD.
5. **Progressive enhancement.** The story remains complete without custom
   cursors, WebGL, or motion.

## Visual system

### Palette

- Ink: `#12110f` — main dark background and text.
- Paper: `#f2eee7` — warm gallery background.
- Soft white: `#fffaf2` — highlights and light typography.
- Sage: `#9aa78e` — calm accent for focus frames and small details.
- Terracotta: `#bd7258` — warm action/accent color.

The accent can later be sampled from her own strongest photographs.

### Typography

- Display: an expressive editorial serif with contrast and personality.
- Interface/body: Geist, already installed by the Nova preset.
- Large titles should be short; body copy should remain conversational.
- Use uppercase micro-labels sparingly for dates, categories, and image counts.

### Image direction

Use temporary Unsplash images with a consistent documentary/editorial mood:
natural light, real people, subtle color, intimate framing, and visible texture.
Avoid generic studio stock, unrelated aesthetics, and random images chosen only
to fill space. Keep the temporary image list centralized so every URL can be
replaced with a local photograph later.

## Page narrative

### 1. Opening frame — attention

The page begins almost black. A small line appears: “Photography is the art of
noticing.” `TrueFocus` then moves through the words “Light. People. Stories.”
Behind it, a full-bleed portrait slowly resolves from blur into focus.

The photographer's temporary name and a restrained “Explore the stories” link
arrive last. The hero should fill the first viewport without feeling crowded.

Components and motion:

- `TargetCursor` becomes a rotating focus reticle on desktop.
- `TrueFocus` is the central signature interaction.
- GSAP intro timeline: ambient fade → focused phrase → photograph reveal →
  nameplate and scroll invitation.
- A subtle GSAP scroll cue leads naturally to the first collection.

### 2. Selected stories — discovery

Three visual stories appear in a `ScrollStack`. Each card uses one large image,
a short title, a human one-line description, year, and image count. Suggested
temporary chapters: “Quiet Mornings,” “Between Generations,” and “Celebration.”

GSAP adds depth within each card: image scale settles from 1.06 to 1, metadata
enters on a slight delay, and the previous card loses contrast as the next one
takes focus. The stack must not trap normal page scrolling on touch devices.

### 3. Featured sequence — immersion

`MorphSlider` presents 3–5 signature photographs as a deliberate sequence, not
an infinite gallery. Captions become fragments of story rather than “Photo 1.”
Autoplay stays disabled initially so visitors control the pace.

The custom cursor locks gently onto controls through `.cursor-target`. On
mobile, clear native controls replace cursor-led affordances.

### 4. The act of seeing — personality

A light paper-colored section provides a quiet break. `TrueFocus` returns with
the phrase “The extraordinary lives inside the ordinary.” A short biography
explains why she photographs and what she wants people to feel.

An adapted `ProfileCard` may hold her portrait, but its holographic styling
should be reduced significantly. It should feel like a tactile photographic
print, not a collectible trading card.

### 5. Experiment / darkroom — play

One photograph uses `HalftoneReveal` as an interactive “developing image.” This
is the only intentionally experimental section. A short note invites her to
keep trying new subjects, formats, and ideas.

If performance is healthy, `ShapeBlur` can sit quietly behind the section title.
`MetaBalls` and `MoltenMetal` remain alternate directions and are not included
in the first build.

### 6. Contact — connection

A warm dark closing section says: “Have a story worth remembering?” A
`BorderGlow` card contains Instagram, WhatsApp/email, location, and a contact
action. The glow uses sage and terracotta rather than the component's default
neon rainbow.

The footer closes with a small personal dedication: “Made to celebrate a way
of seeing the world.”

## Navigation

Use `GooeyNav` for desktop with four anchors: Stories, About, Experiments, and
Contact. It appears after the intro timeline and becomes a compact sticky pill
when scrolling. Mobile uses a simple accessible menu without particle effects.

## GSAP motion system

### Intro timeline

1. Background and grain fade in: 0–0.6s.
2. Opening statement rises and sharpens: 0.35–1.1s.
3. `TrueFocus` begins: approximately 0.9s.
4. Hero photograph clip-path opens vertically: 1.2–2.2s.
5. Nameplate and navigation arrive: 1.8–2.5s.
6. Scroll cue starts a slow loop only after the main sequence completes.

The intro should be skippable by scrolling and must not block interaction.

### Scroll vocabulary

- Images reveal with masks/clip paths, never repetitive fade-ins everywhere.
- Text uses small vertical travel (16–28px) and blur-to-sharp transitions.
- Large photographs receive restrained parallax (maximum 4–6%).
- Collection labels animate once; interactive controls respond every time.
- GSAP contexts are scoped per section and fully reverted on unmount.

### Cursor behavior

- The default cursor is replaced only on devices with `pointer: fine` and
  `hover: hover`.
- Focus corners expand around links, controls, featured images, and contact
  actions marked `.cursor-target`.
- Decorative text and normal paragraphs remain untargeted.
- Cursor color changes between dark and light sections while maintaining
  contrast.

### Reduced motion

When `prefers-reduced-motion: reduce` is active, disable the spinning cursor,
parallax, smooth scrolling, autoplay, shader motion, and staggered timelines.
Show all content immediately with simple opacity transitions or no animation.

## Responsive behavior

- Desktop: full custom cursor, sticky gooey navigation, layered editorial
  compositions, and the complete motion system.
- Tablet: reduced parallax and particle counts; story cards become shallower.
- Mobile: native cursor/touch, normal document scrolling, simpler navigation,
  static or lightweight hero background, and large reachable gallery controls.
- Maintain readable content at 320px width and avoid `100vh` assumptions by
  using dynamic viewport units where appropriate.

## Component selection for version one

### Required

- `TargetCursor`
- `TrueFocus`
- GSAP
- `GooeyNav`
- `ScrollStack`
- `MorphSlider`
- `BorderGlow`

### Optional after performance review

- `HalftoneReveal`
- `ShapeBlur`
- Adapted `ProfileCard`

### Deferred

- `MetaBalls`
- `MoltenMetal`

Deferring is intentional: both are visually strong, but using every effect
would make the portfolio feel like a component demo and increase GPU cost.

## Build plan

### Phase 1 — foundation and first meaningful preview

- [x] Create the initial centralized Unsplash hero placeholder.
- [x] Move `TargetCursor` and `TrueFocus` into production components with styles.
- [x] Build the opening frame and its GSAP intro timeline.
- [x] Add reduced-motion and pointer-capability fallbacks immediately.
- [x] Verify a successful local render for the first visual direction.

### Phase 2 — portfolio narrative

- [x] Add the supplied OBJ camera as a Three.js narrative bridge with GSAP scroll motion.
- [x] Establish reusable GSAP word-by-word title reveals for major sections.
- [x] Add `GooeyNav` and section anchors.
- [x] Integrate `ScrollStack` for three story collections.
- [x] Integrate `MorphSlider` for the featured sequence.
- Build the About section and decide whether `ProfileCard` improves it.

The current camera source is approximately 47 MB across geometry and textures.
Before publishing, convert it to compressed GLB and resize/compress the 29 MB
normal map so the visual can remain without imposing the current transfer cost.

### Phase 3 — signature moments

- [x] Add the darkroom experiment with `HalftoneReveal`.
- [x] Add a restrained `MetaBalls` atmosphere to the About/contact passage.
- [x] Add the contact card with a restrained `BorderGlow` palette.
- Add section-to-section GSAP transitions and cursor color changes.

### Interaction revisions from visual review

- [x] Restrict TargetCursor locking to individual interactive controls.
- [x] Replace the heavy three-pixel reticle with a smaller one-pixel focus mark.
- [x] Disable the custom cursor reliably for coarse pointers and touch devices.
- [x] Fix the Stories title selector so caption typography cannot leak into headings.
- [x] Hide the desktop ScrollStack scrollbar and remove nested-scroll behavior on mobile.
- [x] Reduce the camera scale and increase its pointer-driven range of movement.

### Phase 4 — quality and replacement readiness

- Test desktop, touch, keyboard, and reduced-motion experiences.
- Optimize image sizes, lazy loading, and off-screen animation pausing.
- Centralize all temporary copy and image data for easy future replacement.
- Run build/lint and perform visual review at representative breakpoints.

## Definition of success

- The first five seconds communicate photography, focus, and personality.
- Visitors can reach the first portfolio story without waiting for animation.
- The page feels coherent when every animation is disabled.
- Temporary Unsplash images can be replaced without changing component code.
- Mobile remains smooth and readable on a mid-range device.
- The result feels made for one photographer, not assembled from effect demos.
