# PhotoPortfolio design plan

> The detailed approved direction is now documented in
> `docs/FINAL_DESIGN_BLUEPRINT.md`. This note preserves the initial concept and
> planning history.

## Creative idea

Build the site as a cinematic visual essay rather than a conventional grid of
thumbnails. The photographs remain the loudest element; typography, movement,
and transitions create rhythm around them. The emotional goal is to celebrate
the photographer's eye and make publishing new work feel exciting.

## Proposed experience

1. **Opening frame** — one signature photograph fills the screen, with a quiet
   nameplate, a short personal statement, and a subtle invitation to explore.
2. **Moving contact sheet** — selected work appears in an editorial sequence
   with varied scale, spacing, and restrained scroll-based motion.
3. **Story collections** — real categories become immersive chapters instead
   of generic filter tabs.
4. **About the photographer** — a warm portrait, her story, and why she
   photographs people and moments.
5. **Creative journal** — experiments, behind-the-scenes work, and new ideas so
   the site encourages continued creation.
6. **Closing invitation** — contact and social links presented as a personal,
   confident invitation rather than a sales-heavy form.

## Visual direction

- Editorial and tactile: warm off-white, charcoal, one muted accent sampled
  from the photography, generous negative space, and elegant serif headlines.
- Motion should feel photographic: slow reveals, soft focus-to-sharp moments,
  contact-sheet movement, and gentle parallax. Respect reduced-motion settings.
- Avoid a template-like masonry wall as the main experience. Use curated image
  pairings and pacing, with a simpler accessible gallery underneath.
- Design mobile-first because most visitors will arrive through social links.

## Build phases

1. **Inventory** — review every dropped component and asset; record its purpose,
   dependencies, quality, and whether to use, adapt, or leave out.
2. **Content map** — confirm the photographer's name, short biography, contact
   links, portfolio categories, and select 12–20 strong launch photographs.
3. **Design system** — define type, palette, spacing, image ratios, buttons,
   focus states, and motion rules based on the real photographs.
4. **First viewport** — build the hero and opening transition as the small,
   recognizable slice of the final site.
5. **Portfolio narrative** — build curated collections, image viewing, About,
   journal/experiments, and contact sections using the strongest components.
6. **Polish and access** — responsive art direction, keyboard navigation,
   reduced motion, semantic structure, image alt text, and loading states.
7. **Performance** — responsive image formats/sizes, lazy loading, font
   optimization, animation profiling, and a clean production build.
8. **Review and publish** — review together with the photographer, refine copy
   and selections, then connect the preferred domain and hosting.

## Next input needed

Drop the available components and assets into `component-drop/`. Once they are
there, the next step is a component inventory and a concrete page blueprint
based on what can actually be reused.

## Component direction

The initial component review is documented in `docs/COMPONENT_INVENTORY.md`.
The design will emphasize `MorphSlider` for featured work, `ScrollStack` for
story collections, an adapted `ProfileCard` for the photographer, and only one
GPU-heavy ambient effect in the first viewport.
