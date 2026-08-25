# PhotoPortfolio — animation refactor plan

> The motion decisions here are now incorporated into
> `docs/BRAND_AND_EXPERIENCE_REFACTOR_PLAN.md`, together with the new brand,
> adaptive cursor, bilingual architecture, and component roadmap.

## Why the current experience is failing

The imported `ScrollStack` owns scroll position, runs its own Lenis loop, and
calculates transforms from a mixture of element offsets and either a nested
scroller or the window. The landing page then overrides its height, overflow,
and transforms for different breakpoints. These systems are competing.

The result is fragile:

- window mode does not reliably reproduce the component's original nested mode;
- coarse-pointer detection can disable the behavior on hybrid laptops;
- inline transforms compete with responsive CSS overrides;
- Lenis and native smooth scrolling both try to manage the page;
- the cards' normal document positions and their visual pinned positions drift;
- reverse scrolling is therefore inconsistent.

The correct fix is to keep the visual card design and replace the imported
motion engine.

## Refactor goals

1. One normal page scrollbar controls the entire experience.
2. Story cards visibly stack while scrolling down and unstack in exact reverse
   order while scrolling up.
3. Every major section has an intentional entrance from the left or right.
4. Every major title receives a visible GSAP word or line reveal.
5. Motion remains coherent rather than every element using a different trick.
6. Touch and reduced-motion experiences remain complete and comfortable.
7. WebGL sections load independently so animation does not delay the page.

## 1. Replace ScrollStack with a native sticky stack

Create a portfolio-specific `StoryStack` rather than continuing to patch the
generic React Bits component.

### Structure

- One normal document-flow section.
- Three card wrappers, each with enough vertical spacing to advance the story.
- Each card uses `position: sticky` with a top offset of approximately `10vh`.
- Successive cards use small increasing top offsets so their edges remain
  visible as a physical stack.
- No nested `overflow`, no internal scrollbar, and no Lenis instance.

Native sticky positioning performs the actual stack. It automatically reverses
when the user reverses scroll direction.

### GSAP enhancement

Attach one scrubbed `ScrollTrigger` to each card pair:

- incoming card: `y: 80px → 0`, `scale: 0.98 → 1`;
- previous card: `scale: 1 → 0.94`, brightness `1 → 0.72`;
- image: `scale: 1.06 → 1`;
- metadata: small staggered reveal after the card enters;
- no permanent blur, because blur makes photography look broken and costs GPU.

Use `invalidateOnRefresh: true` and call `ScrollTrigger.refresh()` after images
and fonts are ready. Every trigger is created inside a GSAP context and reverted
on unmount.

### Mobile

Below 768px, retain normal vertical cards with no sticky overlap. Images may
receive a small reveal, but the document must never be pinned or scroll-jacked.

## 2. Establish a reusable GSAP text system

The current `data-*` selectors are scattered through `App.tsx` and do not
guarantee that every title is correctly split or initialized. Replace them with
explicit animation primitives.

### `AnimatedTitle`

A reusable accessible component that:

- receives text or authored lines;
- exposes the full title to assistive technology;
- renders visual word spans with `aria-hidden="true"`;
- clips each line so words can rise from below;
- supports `direction="up"`, `"left"`, or `"right"`;
- animates opacity, translation, rotation, and blur with one consistent ease;
- reveals immediately when reduced motion is requested.

Default title motion:

- `yPercent: 115 → 0`;
- `rotateX: -35deg → 0`;
- `opacity: 0 → 1`;
- stagger: `0.055–0.09s` depending on title size;
- duration: `0.9–1.15s`;
- ease: `power4.out`.

### `RevealCopy`

For paragraphs, labels, and actions:

- direction based on section composition;
- `x: ±48px → 0`;
- `opacity: 0 → 1`;
- optional `blur(8px) → blur(0)`;
- stagger children by `0.08s`;
- trigger once at approximately 82–88% viewport height.

### Initial-state safety

Use CSS classes applied only after JavaScript is ready, or `gsap.set()` inside a
layout effect, so content is never permanently invisible when animation fails.

## 3. Section-by-section choreography

Motion alternates direction to create an editorial rhythm.

### Hero

- Photograph mask opens vertically.
- Kicker enters from the left.
- `TrueFocus` words rise individually and sharpen.
- Photographer name and description enter from opposite sides.
- Navigation arrives last.

### Camera section

- Eyebrow and title enter from the left.
- Camera canvas enters from the right with a small scale settle.
- The 3D camera rotates with page progress and pointer movement.
- Copy follows after the title rather than appearing simultaneously.

### Stories introduction

- Eyebrow enters from the left.
- Main title reveals line-by-line upward.
- Closing sentence enters from the right.
- The first story card begins close enough that there is no empty transitional
  screen.

### Story stack

- Native sticky stacking controls position.
- Card 1 enters from the left, Card 2 from the right, Card 3 from the left.
- Once settled, each card aligns to the same centered stack position.
- Reversing scroll plays every transform backward automatically.

### Featured MorphSlider

- Title block enters from the left.
- Slider mask enters from the right.
- Controls and caption reveal only after the image surface settles.
- Slide transitions remain user-controlled.

### Darkroom / HalftoneReveal

- Reverse the composition: image enters from the left, copy from the right.
- Title reveals upward.
- Halftone interaction begins only after the section entrance completes.

### About and contact

- About title enters from the left.
- Biography enters from the right.
- MetaBalls remains ambient and low-opacity, with no entrance spectacle.
- BorderGlow contact card rises from below and performs one restrained sweep.

### Footer

- Simple opacity and letter-spacing settle; no large motion.

## 4. Centralize motion configuration

Create a single motion configuration module containing:

- shared eases;
- durations and staggers;
- viewport trigger positions;
- media-query rules;
- reduced-motion detection;
- reusable left/right/up presets.

This prevents each section from inventing unrelated timing and makes later
tuning substantially faster.

## 5. Component and file architecture

Proposed production structure:

```text
src/
  components/
    motion/
      AnimatedTitle.tsx
      Reveal.tsx
      motionConfig.ts
    sections/
      HeroSection.tsx
      CameraSection.tsx
      StoriesSection.tsx
      FeaturedSection.tsx
      DarkroomSection.tsx
      AboutContactSection.tsx
    stories/
      StoryStack.tsx
      StoryCard.tsx
  data/
    portfolioContent.ts
  App.tsx
```

`App.tsx` should become composition only. Unsplash URLs, captions, collection
names, and temporary identity copy move into `portfolioContent.ts`.

## 6. Performance work included in the refactor

- Dynamically import CameraScene, MorphSlider, HalftoneReveal, and MetaBalls.
- Render lightweight placeholders until each section approaches the viewport.
- Convert the 47 MB OBJ/PNG camera package to compressed GLB/KTX2 or WebP-based
  textures before deployment.
- Remove the imported ScrollStack Lenis animation loop entirely.
- Pause every WebGL renderer when outside the viewport.
- Cap device pixel ratio and reduce shader work on mobile.
- Refresh ScrollTrigger once after fonts and critical images settle.

## 7. Implementation order

### Pass 1 — animation foundation

- Create `AnimatedTitle`, `Reveal`, and shared motion configuration.
- Refactor the hero and Stories introduction first.
- Confirm every title is visible before and after its trigger.

### Pass 2 — reliable story stack

- [x] Build the native sticky `StoryStack`.
- [x] Remove imported ScrollStack and its Lenis dependency from production use.
- Validate down-scroll, up-scroll, page refresh in the middle of the stack, and
  browser resize.

### Pass 3 — directional section motion

- Break `App.tsx` into section components.
- [x] Apply the first left/right choreography pass to stories, featured work,
  darkroom, approach, About, and contact.
- [x] Set MorphSlider to a four-second cycle that resets after manual changes.
- Coordinate final animation timing with the camera and HalftoneReveal.

### Pass 4 — responsive and reduced motion

- Verify desktop, laptop with touch capability, tablet, and phone behavior.
- Confirm there is no hidden native cursor, nested scrollbar, or pinned mobile
  content.
- Verify the full page with reduced motion enabled.

### Pass 5 — performance and visual QA

- Lazy-load WebGL sections and optimize the camera asset.
- Check layout at 375px, 768px, 1440px, and ultrawide widths.
- Confirm no large blank gaps or clipped titles.
- Profile scroll for dropped frames and memory leaks.

## Acceptance criteria

- The only visible scrollbar is the page scrollbar.
- Story cards stack on downward scrolling and unstack on upward scrolling.
- Refreshing mid-stack produces the correct visual state.
- Every major title has an obvious, smooth GSAP reveal.
- Major two-column sections visibly enter from alternating left/right sides.
- No content stays invisible if GSAP, WebGL, or an image fails.
- Mobile uses predictable normal scrolling with no pinned or trapped areas.
- Reduced-motion mode shows all content immediately and disables scrub effects.
- The page retains its editorial rhythm and does not feel like disconnected
  component demonstrations.
