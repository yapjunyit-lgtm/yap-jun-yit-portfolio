---
name: Yap Jun Yit Portfolio
description: A light, image-led portfolio presenting AI tools and interface craft through project case studies.
colors:
  stone: "#f5f5f2"
  surface: "#ececea"
  surface-hover: "#e5e5e9"
  border: "#d8d9db"
  border-active: "#85868f"
  cobalt: "#3d3eb2"
  cobalt-soft: "#dedff3"
  cobalt-ink: "#282967"
  ink: "#202126"
  secondary-ink: "#62636b"
  muted-ink: "#686972"
  white: "#f7f7f2"
  project-ai-architect: "#d9dfe6"
  project-crm: "#ecdfd1"
  project-willydo: "#e4dded"
  project-wms: "#d6e2e7"
  project-dr-vision: "#eadfe3"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(48px, 5.8vw, 80px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.13em"
rounded:
  small: "5px"
  card: "14px"
  pill: "30px"
spacing:
  page-gutter: "clamp(24px, 5.5vw, 80px)"
  section-large: "110px"
  section-small: "72px"
components:
  action-circle:
    backgroundColor: "{colors.cobalt-soft}"
    textColor: "{colors.cobalt-ink}"
    rounded: "50%"
    size: "48px"
  project-preview:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "9%"
  project-screen:
    backgroundColor: "#ffffff"
    rounded: "{rounded.small}"
  collection-filter:
    textColor: "{colors.secondary-ink}"
    height: "56px"
  case-toolbar:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    height: "80px"
---

# Design System: Yap Jun Yit Portfolio

## Overview

**Creative North Star: “The Software Exhibition”**

The portfolio presents real software as the exhibition: concise editorial framing leads into spatial product previews, then detailed case studies explain each project's purpose and Jun Yit's contribution. The mood is light, calm, and precise, with generous breathing room and restrained cobalt emphasis. Manrope carries the interface; Instrument Serif adds selective contrast to italic emphasis.

The opening pairs “Software for real work.” with a compact five-image spatial hero. AI Architect leads both the hero composition and the internship collection. A portrait-led About section and cobalt contact footer follow the collection. The design adapts spatial project presentation from the cited portfolio reference without borrowing its portrait, signature, claims, or imagery.

**Key Characteristics:**
- Light stone canvas, charcoal text, and cobalt interaction accents.
- Product imagery leads; project-specific muted stages preserve screenshot legibility.
- Editorial hierarchy, quiet labels, and clear case-study navigation.

## Colors

The palette keeps the interface neutral so project imagery carries most of the color; cobalt marks interaction and the contact close.

### Primary
- **Cobalt**: navigation states, links, selected collection filters, and the contact footer.
- **Soft Cobalt**: selected icon controls and selection surfaces; **Cobalt Ink** supplies readable text on that fill.

### Neutral
- **Stone**: page and dialog background.
- **Surface** and **Surface Hover**: quiet control and interaction surfaces.
- **Ink**, **Secondary Ink**, and **Muted Ink**: primary copy, supporting copy, and quiet metadata.
- **Border** and **Active Border**: dividers and stronger outlines.
- **Warm White**: footer foreground text.
- **Project Stages**: muted blue-gray, warm beige, lilac-gray, blue-gray and dusty pink (`#eadfe3`) grounds for AI Architect, D&Z CRM, WillyDo, WMS and Dr Vision media respectively.

**The Cobalt Signal Rule.** Reserve cobalt for navigation, interaction, and the contact close; project previews supply the broader color variation.

## Typography

**Display Font:** Manrope (with sans-serif fallback)  
**Body Font:** Manrope (with sans-serif fallback)  
**Label/Mono Font:** IBM Plex Mono (with monospace fallback)  
**Accent Font:** Instrument Serif (with Georgia fallback)

**Character:** Manrope keeps headlines and interface copy direct and contemporary. Instrument Serif appears selectively in italic emphasis; IBM Plex Mono gives section labels and motion controls a compact technical register.

### Hierarchy
- **Display** (500, clamp(48px, 5.8vw, 80px), 1.04): concise hero and major section headings; hero has tighter 1.04 leading and negative tracking.
- **Headline** (500, clamp(40px, 5.2vw, 74px), 1.05): section headings.
- **Title** (500, clamp(29px, 2.8vw, 38px), 1.25): project names and case-study headings.
- **Body** (400, 14–16px, 1.8–1.9): readable descriptions and case-study narratives, typically constrained to 58–66ch.
- **Label** (400, 10–11px, 1.6, tracked uppercase where section labels): metadata and section markers.

**The Serif Accent Rule.** Use Instrument Serif for brief emphasis, not for long copy or the primary interface hierarchy.

## Layout

Desktop content uses a centered container capped at 1440px with responsive horizontal padding from 24px to 80px. The first viewport has a two-column split: copy on the left and a five-image 3D field on the right. On mobile it becomes a one-column introduction followed by a horizontally scrollable, snap-aligned image strip.

The internship collection opens with a full-width AI Architect feature, with the interface at left and project context at right. Four evenly aligned previews follow in two columns. Its three filters show 5 internship, 13 other, or all 18 projects. At 767px and below, cards become a single vertical column. Case studies use a full-screen native dialog with a sticky toolbar, wide media stage, two-column story area, gallery, and previous/next navigation; these sections stack on mobile. The About section pairs portrait and copy on desktop and stacks on mobile.

## Elevation & Depth

Depth comes from contained screenshots on muted stages, subtle screen shadows, and the hero's perspective transforms. Collection previews use a soft resting shadow that strengthens on hover; the hero planes separate with pointer and scroll input. Motion responds to input rather than running a continuous render loop. Reduced-motion settings and the motion control remove transitions and spatial response.

### Shadow Vocabulary
- **Screen Resting:** `0 3px 6px #10132012, 0 24px 38px -14px #10132045` on project screens.
- **Screen Hover:** `0 3px 7px #10132015, 0 30px 46px -14px #10132050` on hovered previews.

## Shapes

The interface favors softly rounded image stages and restrained controls: 14px project stages, 5px screen crops, circular action controls, and pill-shaped preview affordances. Thin neutral rules organize sections and metadata. The profile portrait uses a distinctive arch with small lower corners; the contact close repeats circular geometry.

## Components

### Navigation
A quiet sticky header uses a translucent stone surface and a thin reading-progress line. Links are small, with cobalt hover and active states; the active desktop item adds a small dot. On mobile, links move into a stacked menu. Motion control and menu targets retain a 44px minimum target.

### Buttons and Actions
The homepage leads with a filled cobalt action. Project cards use outlined circular arrows. The circle turns and lifts on hover; keyboard focus uses a visible cobalt outline with offset. Contact uses a large outlined circular email action that fills warm white on hover.

### Chips
Collection filters are understated text controls with counts. The active filter turns cobalt and gains a thin underline; all filters remain directly operable.

### Cards / Containers
Project cards have no enclosing panel: an aspect-ratio stage, contained product screenshot, small provenance label where needed, metadata, title, description, and stack. The stage uses a project-specific muted color. The image stays contain-fit to preserve the source screen. The entire card is one link with a visible circular arrow. Hover and keyboard focus fill the arrow in cobalt.

### Contact Footer
The cobalt close leads directly with the “Let’s make something useful” headline and circular email action. The email and availability line sit together below it, alongside LinkedIn and phone links.

### Case Study Dialog
Native full-screen dialogs keep each project shareable by hash URL. A sticky toolbar contains close and project context; content uses a large contain-fit cover, project facts including “Built for”, narrative, workflow list, “Beyond the interface” engineering detail, gallery, stack links, and previous/next controls. Escape closes; keyboard focus returns to the opener. Full-resolution media can be opened directly.

### Signature Component: Spatial Hero
Five keyboard-focusable image links occupy a perspective field with AI Architect foremost and Dr Vision at the upper right. Pointer movement tilts the field and scroll position opens the planes apart; focus and hover bring a plane forward. Mobile replaces overlap with a swipeable horizontal strip.

## Do's and Don'ts

### Do:
- **Do** preserve light stone surfaces, charcoal copy, and cobalt interaction cues.
- **Do** keep product screenshots contained and label prototype, sample, QA, or demo media accurately.
- **Do** keep the first screen concise and image-led, with AI Architect in front of the five-preview hero.
- **Do** preserve keyboard focus, native dialog behavior, touch usability, and reduced-motion behavior.

### Don't:
- **Don't** add decorative dashboard data, abstract artwork, or ungrounded project claims.
- **Don't** crop screenshots in ways that hide interface content.
- **Don't** present prototype or illustrative media as production evidence.
