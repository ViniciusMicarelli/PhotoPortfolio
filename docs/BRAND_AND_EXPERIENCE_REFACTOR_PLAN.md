# PhotoPortfolio — brand and experience refactor

## Outcome

Refactor the current experiment into a bilingual, emotionally coherent photography
portfolio that feels authored for one photographer. The final experience should be
memorable because of its images, pacing, language, and point of view—not because it
contains the greatest possible number of effects.

This document supersedes the broader direction in `FINAL_DESIGN_BLUEPRINT.md` and
incorporates the technical motion decisions from `ANIMATION_REFACTOR_PLAN.md`.

## Implementation status — 2026-08-24

The refactor is implemented in the current application:

- “Luz que Fica” tokens, typography, editorial layout, and Portuguese-first copy.
- `/pt` and `/en` experiences backed by one typed content model.
- Surface-aware focus cursor, mobile navigation, accessible animated titles, and
  alternating GSAP chapter reveals.
- Native reversible story stack, contact sheet and keyboard lightbox, film strip,
  four-second MorphSlider, process timeline, darkroom, about, and contact chapters.
- Lazy Three.js camera with scroll travel, pointer/drag rotation, compressed Meshopt
  GLB geometry, a 2K compressed material, and static fallback.
- Near-viewport mounting for WebGL effects plus reduced-motion and mobile fallbacks.
- Branded 1200×630 social-preview artwork and localized Open Graph/X metadata.

The public identity now uses **Adriana Freitas**, with `@dkafreitas` as the first
confirmed contact route. Her photographs, biography, remaining contact links, and any
real testimonials remain intentionally replaceable rather than fabricated.

## Working brand platform

The photographer's confirmed public name is Adriana Freitas. The original concept
continues as the emotional and editorial foundation rather than the visible wordmark.

### Working concept: Luz que Fica

**English expression:** Light That Remains  
**Essence:** notice, preserve, encourage  
**Promise:** transform ordinary affection into lasting visual memory  
**Point of view:** the most meaningful photographs are often the quiet moments that
would otherwise pass unnoticed.

“Luz que Fica” remains the creative direction rather than the permanent business name.
The visible brand is now “Adriana Freitas — Fotografia”, while the concept continues
through the manifesto and voice.

### Voice

- Warm and intimate, without becoming sentimental or vague.
- Poetic in headlines; direct and useful in navigation and calls to action.
- Written in first person when her real story is available.
- Portuguese is the source language. English is adapted for feeling and rhythm,
  rather than translated word for word.
- Never invent awards, clients, testimonials, years of experience, or availability.

### Temporary core copy

| Purpose | Portuguese | English |
|---|---|---|
| Opening | Luz. Pessoas. Histórias. | Light. People. Stories. |
| Manifesto | Há momentos que não pedem para ser lembrados. Pedem apenas que a gente perceba. | Some moments do not ask to be remembered. They simply ask us to notice. |
| Portfolio invitation | Ver histórias | View stories |
| About theme | Fotografar é cuidar do que o tempo levaria. | Photography is a way of caring for what time might carry away. |
| Contact | Vamos guardar uma história juntos? | Shall we preserve a story together? |

## Visual identity

### Palette

The palette should feel like paper, skin, earth, and a darkroom.

| Token | Value | Role |
|---|---:|---|
| `--ink` | `#12110F` | dark backgrounds, type on paper, cursor on light areas |
| `--paper` | `#F3EFE7` | primary light canvas |
| `--flash` | `#FFF9EF` | high-contrast highlights and type on dark areas |
| `--clay` | `#B86D52` | primary action and human warmth |
| `--sage` | `#8E9A84` | quiet secondary accent |
| `--graphite` | `#2A2824` | cards and dark secondary surfaces |
| `--line-light` | `rgba(18,17,15,.16)` | dividers on paper |
| `--line-dark` | `rgba(255,249,239,.18)` | dividers in dark sections |

Terracotta is the main active color. Blue and purple effects currently supplied by
individual components should be recolored or removed so the site does not resemble a
technology portfolio.

### Typography

- Display: one expressive editorial serif for short headlines and numbers.
- Text/UI: Geist, already present, for body copy, metadata, and navigation.
- Titles use fluid sizes and intentional line breaks; they must not shrink into the
  tiny spaced-out text seen in the current Stories heading bug.
- Micro-labels use uppercase, moderate tracking, and short phrases only.
- The wordmark is typographic until her final public name is confirmed. No decorative
  generated logo is needed in the first refactor.

### Graphic language

- Fine focus brackets appear around selected words, images, and navigation states.
- Contact-sheet numbers (`01 / 06`) create a photographic archive feeling.
- Warm grain is a low-opacity CSS overlay, not a heavy filter over every photograph.
- Thin rules and generous negative space create editorial rhythm.
- Rounded corners become purposeful: small for photographs and controls; larger only
  for the story stack. Avoid giving every section the same floating-card silhouette.
- Photography remains natural. Do not force one global color filter over future work.

## Experience narrative

### 1. Opening frame — attention

Full-height portrait with a dark-to-transparent wash. The opening sequence resolves
from blur into focus. `TrueFocus` moves through “Luz. Pessoas. Histórias.”, followed
by the photographer name and one clear invitation.

Motion: ambient image scale, line-mask title reveal, focus-frame movement, then the
navigation and scroll cue. On mobile, the sequence is shorter and no custom cursor is
rendered.

### 2. Manifesto — intention

A quiet paper section creates the first contrast change. One oversized sentence is
revealed line by line while a small photograph enters from the opposite edge. This is
where the cursor changes from paper white to ink black.

### 3. The instrument — craft

The supplied 3D camera is a compact narrative bridge, not a full-screen product demo.
The model drifts laterally, rotates gently with scroll, and reveals short fragments
about attention, patience, and light. It is lazy-loaded and has a static image fallback.

### 4. Histórias — selected stories

The native `StoryStack` remains the central portfolio interaction. Cards stack with
normal page scrolling and unstack symmetrically when scrolling upward. Each story has
one decisive image, title, category, year, image count, and a short human sentence.

### 5. Contact sheet — breadth

A new `ContactSheetGrid` shows 8–12 smaller images with archive numbering. Desktop
uses a slightly irregular editorial grid; mobile uses a stable two-column grid. Hover
or focus reveals the caption. Selecting an image opens an accessible lightbox.

### 6. Featured sequence — immersion

`MorphSlider` presents three featured frames. It advances every four seconds, pauses
while the page is hidden or the pointer is over the controls, and restarts its full
four-second timer after manual navigation. Captions describe the moment, not “One”,
“Two”, or “Three”.

### 7. How I photograph — process

A new three-step `ProcessTimeline`: perceber, aproximar, preservar / notice, connect,
preserve. Alternating image and text blocks enter from left and right, linked by a
fine vertical progress line.

### 8. Darkroom — experimentation

`HalftoneReveal` becomes a tactile journal interlude. The effect is limited to one
strong image, with a nearby text block explaining curiosity and experimentation.
Touch users receive a tap/drag behavior; reduced motion shows the photograph directly.

### 9. About — the person behind the camera

A genuine portrait and first-person biography eventually replace the placeholder.
`BorderGlow` may frame one small quotation or contact card, recolored to clay/sage.
`MetaBalls` is retained only as a very low-contrast ambient field in this transition,
or removed if it competes with the portrait.

### 10. Invitation — contact

A calm final frame contains city/region, specialties, Instagram, email/WhatsApp, and
one direct call to action. No fake form is required until the preferred contact route
is known. Footer navigation includes language, accessibility, and copyright details.

## Motion system

More motion should mean more continuity, not more simultaneous effects.

### Four motion verbs

1. **Focus** — blur resolves, focus brackets align, cursor tightens.
2. **Reveal** — titles rise through a clipped line mask; photos uncover horizontally.
3. **Drift** — photographs and the camera move slowly with depth.
4. **Stack** — story surfaces collect and release with scroll.

Every animation must use one of these verbs. Random bounce, rotation, or particle
motion that does not support them should be removed.

### Title choreography

- Hero: word sequence followed by a masked photographer-name reveal.
- Section titles: split by visual lines, each line translating from `yPercent: 110`.
- Editorial statements: words fade from muted to full ink as the user scrolls.
- Small labels: short tracking collapse and opacity reveal.
- Titles animate once by default; returning content stays readable.
- Screen readers receive unsplit text, and reduced-motion users receive the final
  state immediately.

### Directional rhythm

- Alternate primary reveals by chapter: left, right, left, right.
- Images move farther than copy, but desktop translation stays under roughly 8vw.
- Mobile uses smaller vertical reveals instead of content starting outside the screen.
- Only one high-energy effect occupies a viewport at a time.
- Background and cursor colors transition together at chapter boundaries.

### GSAP architecture

- Register plugins once in the motion entry point.
- Scope timelines with `gsap.context()` and always revert on unmount.
- Use `ScrollTrigger.matchMedia()` for desktop, mobile, and reduced-motion behavior.
- Refresh triggers after fonts, important images, and the 3D fallback have settled.
- Native sticky positioning owns layout; GSAP only enhances card scale, image depth,
  captions, and shadows.
- Do not mix Lenis, nested scroll containers, and browser scrolling.

## Adaptive cursor redesign

The current white cursor disappears on paper-colored sections. `TargetCursor` should
be wrapped or replaced by a site-level `CursorController`.

### Behavior

- Every chapter declares `data-cursor-theme="dark|light|accent"`.
- On paper/white sections the cursor uses `--ink`; on dark photography it uses
  `--flash`; active links use `--clay`.
- An `IntersectionObserver` or the section's ScrollTrigger updates cursor CSS variables
  at the visual midpoint of the viewport.
- Do not depend on `mix-blend-mode: difference`; it is inconsistent over images and
  composited WebGL surfaces.
- Focus brackets become compact over links, enlarge around photographs, and show a
  short “ver / view” label only where an image actually opens.
- Large layout containers must never be `.cursor-target`; only actionable elements and
  intentional image frames can attract the cursor.
- Disable the custom cursor for coarse pointers, touch screens, keyboard navigation,
  and `prefers-reduced-motion`. Restore the browser cursor in all those cases.

### Acceptance checks

- Cursor is clearly visible on `#F3EFE7`, `#12110F`, and bright/dark photographs.
- Cursor theme changes without flashing white between sections.
- Every link remains usable when JavaScript, motion, or the custom cursor is absent.
- Mobile never displays the clipped GooeyNav/focus-reticle defect from the screenshots.

## Portuguese and English architecture

Portuguese is the default experience. The URL is the source of truth:

- `/` and `/pt` — Portuguese
- `/en` — English

### Structure

```text
src/
  content/
    pt.ts
    en.ts
    schema.ts
  i18n/
    LocaleProvider.tsx
    locale.ts
  components/
    LocaleSwitcher/
```

- One typed content schema covers navigation, section labels, stories, captions,
  accessibility labels, metadata, and contact copy.
- Presentation components receive content as props and contain no hard-coded language.
- The language switch preserves the current section when possible and is keyboard and
  screen-reader accessible.
- Set the document `lang`, localized page title/description, canonical URL, and
  `hreflang` metadata for both versions.
- Remember the preference locally only as a convenience; a shared `/en` URL must
  always open in English.
- Avoid language flags. Use `PT` and `EN` text labels.

## Component refactor

### Foundation components

- `CursorController` — theme-aware pointer and target states.
- `MotionProvider` — reduced-motion state and shared GSAP setup.
- `AnimatedTitle` — accessible line/word title reveals.
- `Reveal` — left, right, or upward section entrance.
- `SectionIntro` — eyebrow, title, body, and optional index.
- `LocaleSwitcher` — route-aware PT/EN control.
- `ImageFrame` — responsive image, archive number, caption, focal position.
- `MagneticLink` — restrained pointer response for primary actions only.

### Signature portfolio components

- `StoryStack` — native sticky stack with reversible GSAP enhancement.
- `ContactSheetGrid` — archive grid and caption interactions.
- `PhotoLightbox` — accessible dialog, next/previous, swipe, keyboard, and focus return.
- `FilmStrip` — slow horizontal photo rhythm used once between chapters.
- `ProcessTimeline` — three-step photographic approach.
- `CameraChapter` — lazy 3D canvas, fallback image, and synchronized copy.
- `DarkroomReveal` — HalftoneReveal plus its accessible fallback and caption.
- `ChapterTransition` — coordinated background, rule, index, and cursor theme change.

### Current component decisions

| Component | Decision |
|---|---|
| `TrueFocus` | Keep as the opening signature; adapt colors and mobile sizing. |
| `TargetCursor` | Refactor behind `CursorController`; remove fixed white behavior. |
| `GooeyNav` | Keep on desktop with fewer particles; use a clean mobile menu. |
| `CameraScene` | Keep, shrink, lazy-load, compress, and provide a fallback. |
| Native story stack | Keep and extract into `StoryStack`. |
| `MorphSlider` | Keep as one featured sequence with meaningful captions. |
| `HalftoneReveal` | Keep in one darkroom chapter. |
| `BorderGlow` | Use once, recolored to the brand. |
| `MetaBalls` | Reduce to a subtle transition or remove after visual review. |
| Imported `ScrollStack` | Remove from production and delete its unused runtime. |
| `ShapeBlur`, `MoltenMetal`, `ProfileCard` | Do not add; they dilute the photographic identity. |

## Proposed source organization

```text
src/
  app/
    PortfolioPage.tsx
  components/
    brand/
    gallery/
    motion/
    navigation/
    sections/
  content/
  i18n/
  hooks/
  styles/
    tokens.css
    typography.css
    motion.css
  assets/
    3d/
    placeholders/
```

`App.tsx` should only resolve the locale and compose chapters. Content, GSAP timelines,
WebGL setup, and full section markup should no longer live in one monolithic file.

## Responsive and accessible behavior

- Mobile uses normal document scrolling everywhere—never a nested scroll region.
- Sticky story cards use shorter offsets and simpler depth on narrow screens; if the
  content height cannot support a reliable stack, they become ordinary story chapters.
- Navigation becomes a compact menu instead of compressing desktop GooeyNav into a
  clipped row.
- Every image has localized alternative text or an empty alt when decorative.
- All slider, lightbox, menu, and language controls support keyboard use and visible
  focus.
- Color contrast is checked in both cursor themes and every text/background pairing.
- The site remains complete when WebGL is unavailable and when motion is reduced.
- No horizontal overflow at 320px, 375px, 768px, or common desktop widths.

## Performance plan

- Convert the approximately 47 MB OBJ/texture camera payload to compressed GLB with
  appropriately sized WebP/KTX2 textures before publishing.
- Dynamically import Three.js, OGL effects, and the lightbox only near their chapters.
- Pause WebGL and ambient loops outside the viewport and when the document is hidden.
- Centralize temporary Unsplash assets and request responsive widths instead of using
  oversized originals everywhere.
- Reserve image aspect ratios to prevent layout shifts.
- Remove Lenis and unused component dependencies after confirming no remaining imports.
- Keep one WebGL effect per viewport and avoid mounting all canvases at page load.
- Establish budgets during implementation: initial route JavaScript, largest image,
  3D asset, layout shift, and mobile frame rate.

## Delivery plan

### Phase 0 — baseline and content inventory

- Capture desktop/mobile reference states and list current visual defects.
- Centralize all placeholder photographs, captions, links, and personal-data gaps.
- Confirm the existing four-second MorphSlider timer and reversible sticky behavior.
- Record performance and bundle baselines.

**Exit:** current behavior is documented and no content is lost during extraction.

### Phase 1 — brand foundation

- Add color, spacing, typography, radius, and motion tokens.
- Replace stray purple/blue component defaults with clay, sage, ink, and paper.
- Build the wordmark/nameplate, `SectionIntro`, `ImageFrame`, and chapter system.
- Apply the new identity to the hero and manifesto as the representative slice.

**Exit:** the first two chapters already feel like the new brand on desktop and mobile.

### Phase 2 — bilingual content system

- Create the typed PT/EN dictionaries and locale routing.
- Extract all visible strings and accessibility labels.
- Add `LocaleSwitcher`, localized metadata, `lang`, canonical, and `hreflang` behavior.

**Exit:** every chapter works at `/pt` and `/en` without duplicated layout code.

### Phase 3 — motion foundation and cursor

- Build `MotionProvider`, `AnimatedTitle`, `Reveal`, and `CursorController`.
- Recompose existing GSAP code into scoped chapter timelines.
- Implement cursor theme transitions and custom target states.
- Add mobile and reduced-motion variants at the architecture level.

**Exit:** titles are visibly animated, sections alternate coherently, the cursor remains
legible on every surface, and all effects clean up correctly.

### Phase 4 — portfolio chapters

- Extract and refine `StoryStack`.
- Build `ContactSheetGrid`, `PhotoLightbox`, `FilmStrip`, and `ProcessTimeline`.
- Rework MorphSlider captions and timer behavior around real story data.
- Integrate DarkroomReveal and the restrained about/contact treatment.

**Exit:** the page has enough photographic content and pacing to feel complete even
with temporary Unsplash imagery.

### Phase 5 — 3D and performance

- Convert and compress the camera model and textures.
- Lazy-load all canvas experiences and add static fallbacks.
- Remove unused ScrollStack/Lenis/component code and split heavy chapters.
- Optimize responsive images and verify layout stability.

**Exit:** the opening becomes usable quickly on a mid-range phone and no off-screen
canvas consumes continuous rendering time.

### Phase 6 — refinement and handoff

- Test navigation, sliders, lightbox, reverse stacking, cursor themes, and both locales.
- Review 320px through wide desktop layouts plus keyboard and reduced motion.
- Replace temporary personal details and photographs when supplied.
- Run a final copy, contrast, performance, and metadata review.

**Exit:** the portfolio is ready to show her and can accept her photographs without a
layout rewrite.

## Definition of done

- The design is recognizable from a static screenshot without relying on animation.
- Portuguese is complete and default; English is complete and shareable by URL.
- The cursor is dark on light sections, light on dark sections, and absent on touch.
- Every major title has an intentional GSAP reveal without harming accessibility.
- Sections visibly alternate from left and right, with no horizontal overflow.
- Story cards stack and unstack naturally using the main page scroll.
- MorphSlider advances every four seconds and resets after manual interaction.
- The site contains at least three stories, one contact sheet, one featured sequence,
  one process chapter, an about chapter, and a clear contact path.
- Heavy visual components are lazy-loaded, paused off-screen, and have fallbacks.
- No fabricated biography, testimonials, client names, or business claims remain.

## Information needed before the final content pass

Implementation can begin with placeholders, but final publication needs:

- City/region and the kinds of photography she wants to offer or share.
- A short biography in her own words.
- Preferred contact routes beyond the confirmed Instagram profile (`@dkafreitas`).
- 12–20 selected photographs, ideally grouped into three stories.
- Permission and preferred wording for any real testimonial.

## Recommended first implementation slice

Start with Phases 1–3 on the opening frame and manifesto only: apply the new tokens,
Portuguese-first content, line-based title animation, locale switcher, and automatic
cursor contrast. That slice establishes the identity and the reusable foundation before
the larger gallery and WebGL sections are changed.
