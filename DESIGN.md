---
name: Entertainment Hub
description: Cinematic discovery for movies and series.
colors:
  midnight-charcoal: "#101114"
  raised-graphite: "#191a1f"
  soft-graphite: "#202127"
  porcelain-ink: "#f4f3f0"
  muted-silver: "#a8a9ae"
  spotlight-amber: "#e9ab4e"
  amber-highlight: "#f2bf70"
  hairline: "rgba(255, 255, 255, 0.1)"
typography:
  display:
    fontFamily: "DM Sans, Segoe UI, sans-serif"
    fontSize: "clamp(40px, 5vw, 68px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "DM Sans, Segoe UI, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title:
    fontFamily: "DM Sans, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM Sans, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "DM Sans, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1
  catalog:
    fontFamily: "Inter, Segoe UI, sans-serif"
rounded:
  sm: "7px"
  md: "8px"
  lg: "10px"
  poster: "12px"
  pill: "999px"
spacing:
  xs: "5px"
  sm: "8px"
  md: "17px"
  lg: "27px"
  xl: "38px"
  page-gutter: "clamp(20px, 5vw, 76px)"
components:
  button-primary:
    backgroundColor: "{colors.spotlight-amber}"
    textColor: "#171512"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 17px"
    height: "43px"
  button-primary-hover:
    backgroundColor: "{colors.amber-highlight}"
  button-secondary:
    backgroundColor: "rgba(22, 23, 27, 0.72)"
    textColor: "{colors.porcelain-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 17px"
    height: "43px"
  search-input:
    backgroundColor: "rgba(255, 255, 255, 0.045)"
    textColor: "{colors.porcelain-ink}"
    rounded: "{rounded.md}"
    padding: "0 11px 0 14px"
    height: "42px"
  genre-chip-selected:
    backgroundColor: "rgba(233, 171, 78, 0.18)"
    textColor: "{colors.amber-highlight}"
    rounded: "{rounded.pill}"
    padding: "0 13px"
    height: "35px"
  poster-card:
    backgroundColor: "{colors.soft-graphite}"
    textColor: "{colors.porcelain-ink}"
    rounded: "{rounded.poster}"
    size: "2:3"
    width: "clamp(132px, 13.2vw, 190px)"
    border: "1px solid rgba(255, 255, 255, 0.08)"
---

# Design System: Entertainment Hub

## Overview

**Creative North Star: "The Streaming Catalog Wall"**

Entertainment Hub is a focused, cinematic catalog surface: one featured release establishes the moment, then poster-led rails make the depth of the catalog immediately scannable. Keep the artwork in front and the interface quiet, using charcoal layers and compact, legible metadata rather than surrounding posters with heavy containers.

DM Sans gives navigation, titles, and controls one consistent voice. Spotlight amber is reserved for actions and active states, while hover and focus bring a title forward without making the rest of the catalog disappear.

**Key Characteristics:**
- Full-bleed featured artwork followed by horizontal 2:3 poster rails.
- Quiet charcoal layers with a restrained amber action color.
- Focused controls and quick title details revealed in context.

## Colors

The palette pairs **Midnight Charcoal + Spotlight Amber**: deep neutral surfaces keep artwork legible, and a single warm accent marks useful actions and selected states.

### Primary
- **Spotlight Amber** (#e9ab4e): Primary actions, saved-state icons, and selected controls.
- **Amber Highlight** (#f2bf70): Hover and emphasis state for amber actions.

### Neutral
- **Midnight Charcoal** (#101114): Main page and app-shell background.
- **Raised Graphite** (#191a1f): Header and raised surfaces.
- **Soft Graphite** (#202127): Secondary surfaces and loading placeholders.
- **Porcelain Ink** (#f4f3f0): Primary text on dark surfaces.
- **Muted Silver** (#a8a9ae): Supporting copy and inactive navigation.
- **Hairline** (rgba(255, 255, 255, 0.1)): Subtle separators and control borders.

### Named Rules
**The Spotlight Rule.** Amber identifies an action, selected state, or rating; let the title artwork supply the rest of the screen's color.

## Typography

**Display Font:** DM Sans (with Segoe UI, sans-serif)

**Body Font:** DM Sans (with Segoe UI, sans-serif)

**Label Font:** DM Sans; no separate mono face.

**Character:** Clean and contemporary, with compact controls and tightly tracked display titles. The Movies and Series catalog surfaces use Inter while the global shell retains DM Sans. Keep sentence-case labels readable rather than turning metadata into decorative microtype.

### Hierarchy
- **Display** (700, clamp(40px, 5vw, 68px), 1.02, -0.045em): Featured title over the hero artwork.
- **Headline** (700, 34px, 1.15, -0.035em): Collection and detail page headings.
- **Title** (700, 20px, 1.3, -0.02em): Home rail headings and prominent card titles.
- **Body** (400, 15px, 1.7): Descriptions and explanatory copy; keep reading measures near the implemented 68ch maximum.
- **Label** (700, 13px): Buttons, metadata, and compact control text.

### Named Rules
**The One Voice Rule.** Use DM Sans for the global shell and non-catalog surfaces; use Inter only within the Movies and Series catalog pages.

## Layout

The home surface uses a full-width hero above vertically stacked horizontal rails. Each rail scrolls sideways through uniform 2:3 posters and ends with a “See all” route; category and search results use a responsive poster grid instead. The category filter rail hides its scrollbar while retaining horizontal scrolling, with a compact scrubber that stays synchronized and supports track click/drag, arrow, and keyboard navigation. Do not turn the home page into the catalog grid.

The desktop shell is capped at 1680px, with page gutters of `clamp(20px, 5vw, 76px)`. Poster rails use columns from `clamp(132px, 13.2vw, 190px)` on wide screens and `clamp(124px, 31vw, 160px)` on mobile. At 760px and below, navigation wraps, rail arrows give way to touch scrolling, and catalog grids reduce to three columns; at 390px and below they reduce to two.

## Elevation & Depth

Depth comes primarily from tonal surface changes. The sticky header uses a translucent charcoal layer with an 18px backdrop blur. Posters have a soft offset shadow at rest; hover and keyboard focus lift the active poster and add a restrained amber glow, while surrounding cards and rails quiet down. Keep the shadow tied to the interactive state rather than applying floating panels everywhere.

### Shadow Vocabulary
- **Poster rest** (`0 8px 18px rgba(0, 0, 0, 0.22)`): Soft separation between cover art and the page.
- **Poster focus** (`0 18px 34px rgba(0, 0, 0, 0.58), 0 0 25px rgba(233, 171, 78, 0.22)`): Hover or keyboard-focus lift for the active title.

### Named Rules
**The Resting Surface Rule.** Keep surfaces quiet at rest; use stronger depth only to clarify focus and interaction.

## Shapes

The interface uses compact rounded rectangles rather than pill-shaped cards: controls use a 7px radius, poster art uses 12px corners, search fields use 8px, and the brand mark uses 10px. Filter chips and count badges are fully rounded. Keep poster artwork clipped to a consistent 2:3 frame.

## Components

### Buttons
- **Character:** Focused and cinematic.
- **Shape:** 7px radius; 43px minimum height with 17px horizontal padding.
- **Primary:** Spotlight Amber fill with near-black text; hover shifts to Amber Highlight.
- **Secondary:** Translucent graphite fill, light text, and a quiet white border.
- **Focus / Disabled:** A visible 2px amber focus outline; disabled controls reduce opacity and do not lift.

### Chips
- **Style:** Compact pill with a subtle hairline border and muted text.
- **State:** Selected filters use a faint amber fill, amber border, and warm text.

### Cards / Containers
- **Poster cards:** Uniform 2:3 artwork, 12px corners, a thin translucent border, an offset resting shadow, and translucent year/rating badges.
- **Hover / Focus:** Lift the active artwork by 6px and scale to 1.02 with an amber halo; reveal trailer, save, and information actions with a quick metadata overlay.
- **Home rails:** Posters float directly on the dark surface; use responsive horizontal scrolling and a visible “See all” link.

### Inputs / Fields
- **Search:** 42px translucent field with an 8px radius and a thin neutral border.
- **Focus:** Warm the border and background on focus-within without changing the field's layout.

### Navigation
- **Desktop:** Sticky translucent charcoal bar; active destination uses light text and a 2px amber underline.
- **Mobile:** Brand and search remain above a full-width, evenly spaced navigation row; watchlist becomes an icon action.

### Featured Hero
Use full-bleed title artwork with a dark text-safe gradient, a large title, compact release metadata, and direct trailer, information, and save actions. The carousel controls stay attached to the hero and remain keyboard reachable.

## Do's and Don'ts

### Do:
- **Do** keep the 2:3 poster ratio consistent across rails and grids.
- **Do** reserve amber for actions, selection, and meaningful emphasis.
- **Do** keep category grids on dedicated “See all” pages, not as the home-page default.
- **Do** preserve clear keyboard focus and the reduced-motion preference.

### Don't:
- **Don't** surround the home rails with heavy boxed panels or individual scrollbars.
- **Don't** place a kicker or eyebrow above a heading; let the title carry its own hierarchy.
- **Don't** introduce additional typefaces beyond the scoped Inter catalog exception or let long plot copy occupy the poster-card surface.
