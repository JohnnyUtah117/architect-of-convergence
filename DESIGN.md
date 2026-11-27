# Design Brief

## Direction

Architect — a brutalist monochrome editorial site for a system architect, pure black canvas with crisp white typography and hairline structure.

## Tone

High-contrast, utilitarian, tech-focused minimalism: pure black (#000) background, white text, sharp 0-radius corners, bold uppercase micro-labels, generous whitespace, left-aligned content.

## Differentiation

The signature is an "architectural blueprint" feel — hairline borders, monospaced micro-labels, and oversized Space Grotesk display type on pure black, with no color anywhere except restrained monochrome.

## Color Palette

| Token      | OKLCH    | Role                              |
| ---------- | -------- | --------------------------------- |
| background | 0 0 0    | pure black canvas                 |
| foreground | 0.93 0 0 | primary white text                |
| card       | 0.09 0 0 | elevated surfaces                 |
| primary    | 0.93 0 0 | white interactive / CTA           |
| accent     | 0.93 0 0 | white highlight / active states   |
| muted      | 0.08 0 0 | alternate section surfaces        |
| border     | 0.22 0 0 | hairline dividers                 |

## Typography

- Display: Space Grotesk — headings, hero, section titles
- Body: DM Sans — paragraphs, UI labels, form text
- Mono: Geist Mono — micro-labels, eyebrow text, technical annotations
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Flat black base with subtle card elevation (0.09 L) and hairline borders; depth via shadow-elevated on interactive surfaces, never color.

## Structural Zones

| Zone    | Background  | Border   | Notes                                        |
| ------- | ----------- | -------- | -------------------------------------------- |
| Header  | background  | border-b | sticky, hairline bottom border, mono nav     |
| Content | background  | —        | alternate bg-card / bg-muted/30 per section  |
| Footer  | muted/40    | border-t | hairline top border, email + social links    |

## Spacing & Rhythm

Generous section gaps (py-24 md:py-32), left-aligned content in a max-width container, consistent 4px micro-grid with 24px content grouping.

## Component Patterns

- Buttons: sharp 0-radius, white fill with black text (primary), hover invert to outline; subtle 0.2s transitions
- Cards: 0-radius, bg-card, hairline border, shadow-subtle on hover
- Badges: mono micro-label with hairline border, uppercase tracking-widest

## Motion

- Entrance: fade-up 0.6s cubic-bezier on section reveal, staggered
- Hover: instant color/border shifts with 0.2s ease, no bounce
- Decorative: none — restraint reinforces the utilitarian tone

## Constraints

- Monochrome only: pure black + white + greys, no chromatic accents
- Sharp 0-radius corners throughout (brutalist)
- Left-aligned content, bolded labels, generous whitespace
- AA+ contrast: foreground-on-background difference >= 0.7
- Token-only styling; never raw color literals in components

## Signature Detail

Oversized Space Grotesk display type with monospaced Geist Mono eyebrow labels on pure black, framed by hairline borders — an architectural blueprint aesthetic that reads unmistakably as precision engineering.
