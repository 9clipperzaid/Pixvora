# Pixvora Studio portfolio: design rules

Direction (Dec 2026): dark, blue-lit, cinematic studio site, modelled on the layout language of aerukart.com
(chosen by the owner) while keeping our own 3D developer hero, copy and brand.
These rules override `design-system/pixvora-studio/MASTER.md`.

## Logo
- Source: Figma file "Pixvora Studio — Logo". Site uses "05 Primary logo — dark": `public/brand/mark-dark.svg` + "pixvora studio" in Plus Jakarta Sans (Bold / Medium #B3B0A8), via `components/Logo.tsx`.
- Favicon = "08 Favicon 32" (`app/icon.svg`), home-screen icon = "07 App icon 256" (`app/apple-icon.png`).
- The logo keeps its own orange `#E4572E` pixel; the site accent stays cyan.

## Colour
- Background `#030609`, panels `#0C1721`, text `#F5F5F2`, secondary `#A9ADB4`, rules `rgba(255,255,255,.1)`.
- Accent cyan `#17C1FE` for arrows, numbers, active nav, focus, the availability dot.
- Buttons: blue gradient `#0B8EE0 → #0A6FC4` with white text (keeps contrast ≥ 4.5:1).
- Blue light comes from soft radial glows (hero wash, statement glows, "band" sections, footer). No other gradients.
- Faint 12-column lines run over every page (`body::after`).

## Type
- **Instrument Sans** 400/500/600 for everything; **Instrument Serif italic** for the second line of headings.
- Headings are two lines: a sans line, then an italic serif line (`.title > span + em`). Max ~68px.
- Small uppercase labels (`.label`, 12px, 0.08em tracking) for section markers like "01 / Selected work".

## Components
- Header: logo left, boxed uppercase nav in the centre, square blue "Start a project" button right.
- Social rail: square outlined icon buttons fixed on the left (≥1100px only).
- Buttons: square-cornered (`.btn`, `.btn--ghost`), labels roll up on hover (`<Roll>`).
- Work cards: image with white tag chips top-right, title ↗ and year below, staggered two-column grid.
- Services: numbered accordion. Footer: "Have something in mind?" + email + big arrow, then a huge italic serif wordmark.
- No fake clients, logos, testimonials or awards: add them only when they are real.

## Motion
- 3D hero scene (pointer parallax, pauses off-screen).
- Process section: a glossy 3D "P" mark (components/LogoScene.tsx) stays pinned on the left and turns with scroll; the four steps blur in once on the right.
- Hover: label roll, image zoom, arrow nudge. Everything respects `prefers-reduced-motion`.
