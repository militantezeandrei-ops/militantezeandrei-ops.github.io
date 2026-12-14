---
name: modern-web-guidance
description: Compact web design, CSS architecture, animation, UI component, accessibility, and performance skill distilled from GoogleChrome/modern-web-guidance. Use whenever creating, redesigning, or updating any website, landing page, portfolio, or web UI.
---
# Modern Web Guidance (Compact)

Distilled from [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance). Follow these standards as the default baseline for every website you build or redesign.

For niche patterns not covered below (e.g., passkeys, WebMCP, specific autofill forms), query the live corpus on demand:
```sh
npx -y modern-web-guidance@latest search "<2-5 word generic query>"
npx -y modern-web-guidance@latest retrieve "<id>"
```

---

## 1. CSS Architecture & Tokens
- **Cascade Layers**: Declare layers upfront (`@layer reset, tokens, base, layout, components, animations, utilities;`). Avoid BEM specificity wars; use `:where()` for low-specificity defaults and `@scope` for proximity-based subtree scoping.
- **No Global `*` Resets**: Avoid broad resets on `*` that override lower layers or web components; reset targeted elements cleanly inside `@layer reset`.
- **Intent-Driven Selectors**: Use `:not()` (e.g. `button:hover:not(:disabled)`), `:has()` for parent state without JS classes, `:is()`/`:where()` to avoid rule duplication, and native CSS nesting for readability.
- **Logical Properties**: Prefer `margin-inline`, `padding-block`, `min-block-size`, `max-inline-size`, `text-align: start` where layout should adapt to writing modes.
- **Tiered Design Tokens**: Define literal -> semantic -> component custom properties on `:root`. Never scatter magic hex/padding values inline.

## 2. Color, Dark Mode & Contrast
- **Color Scheme**: Add `<meta name="color-scheme" content="dark light">` (or `light dark`) in `<head>` and set `color-scheme` on `:root` so scrollbars, form controls, and canvas avoid FOUC.
- **Adaptive Tokens**: Use `light-dark(var(--light), var(--dark))` on semantic tokens and `accent-color` / `scrollbar-color` (never animate `scrollbar-color`).
- **Tints & Mixing**: Use predefined tokens first; when mixing dynamically, use `color-mix(in oklab, ...)` — **never** `in oklch` with neutrals (avoids Chromium low-chroma magenta hue bug).
- **WCAG Contrast & Forced Colors**: Enforce >= 4.5:1 for normal text and >= 3:1 for large text (24px / 18.66px bold), icons, and UI boundaries. Never use color alone for state (pair with icons/text). Add `@media (forced-colors: active)` borders/outlines since shadows and gradients are stripped.

## 3. Typography & Responsive Layout
- **Fluid & Zoom-Safe Sizing**: Use `rem` (never `px`) for font sizes and unitless `line-height` (e.g., `1.5`). For fluid headings, combine font + viewport units in `clamp()` with `max <= 2.5 * min` (e.g., `clamp(2rem, 1.2rem + 3vw, 4.5rem)`) so 200% zoom always works (WCAG 1.4.4).
- **Readability**: Cap paragraphs to `max-inline-size: 60ch–65ch`, use `overflow-wrap: break-word`, apply `text-wrap: balance` selectively on headings (never `*` or boxed badges) and `text-wrap: pretty` on paragraphs.
- **Flexible Text Containers**: Never fix `height`/`block-size` on buttons, cards, or tabs; use `min-block-size` so WCAG text-spacing overrides never clip content.
- **Responsive Layouts**: Use CSS Grid (`minmax()`, `auto-fit`), Flexbox, Container Queries (`container-type: inline-size`), `dvh` viewport units, and explicit `aspect-ratio` on media to prevent CLS.

## 4. Motion & Scroll-Driven Animations
- **Compositor Only**: Animate `opacity`, `transform` (or individual `translate`, `scale`, `rotate`), and `clip-path` — never `width`, `height`, `top`, or `left`.
- **Scroll-Driven Animations (CSS-First)**:
  - Scroll progress bar: `animation-timeline: scroll(root)` inside `@supports (animation-timeline: scroll())`.
  - Scroll entry/reveal effects: `animation-timeline: view()` + `animation-range: entry ...` inside `@supports ((animation-timeline: view()) and (animation-range: entry))`.
  - Always declare `animation-timeline` and `animation-range` **after** the `animation` shorthand.
  - **Fallback**: Never use `scroll-timeline-polyfill`. Use progressive enhancement for decorative effects or a tiny feature-detected `IntersectionObserver` / scroll listener fallback.
- **Physics Easing**: Use CSS `linear(...)` spring curves stored in custom properties with an explicit duration and `cubic-bezier()` / `ease-out` fallback.
- **View Transitions**: Use `document.startViewTransition()` (feature-detected) for crisp state/tab/theme transitions.
- **Reduced Motion (Mandatory)**: Default to static final-visible states and opt into spatial/scroll animations inside `@media (prefers-reduced-motion: no-preference)`, or gently shorten/calm fades inside `@media (prefers-reduced-motion: reduce)`. Never apply global `animation-duration: 0.01ms`. Never flash > 3 times/sec. Provide a visible Pause/Play control for auto-running motion lasting > 5s.

## 5. Native UI Primitives & Top-Layer Overlays
- **Modal Dialogs**: Use native `<dialog>` opened with `showModal()` or `command="show-modal" commandfor="id"`.
  - Do **not** add `role="dialog"`, `aria-modal`, custom focus traps, or `overflow: hidden` on `body`.
  - Prevent background scroll chaining with `overscroll-behavior: contain` on both `dialog:modal` and `dialog::backdrop` (plus `overflow: hidden` on `dialog::backdrop`).
  - Use `closedby="any"` for light-dismiss (with a `pointerdown`/`pointerup` bounds fallback when `!('closedBy' in HTMLDialogElement.prototype)`).
  - Animate entry/exit via `@starting-style`, `transition-property: opacity, transform, display, overlay`, and a separate `transition-behavior: allow-discrete` declaration (with `data-closing` fallback for browsers lacking discrete `display`/`overlay` exit transitions).
- **Non-Modal Overlays**: Use `popover` (`auto` or `manual`) for menus, tooltips, and drawers, styled with `:where(:popover-open, .\:popover-open)` if polyfilled.
- **Native Forms**: Use `<label for>`, proper `autocomplete`, `aria-live="polite"` status/error regions, and native `<button type="button|submit">`.

## 6. Accessibility & Performance Checklist
- **Landmarks & Keyboard**: Include a skip link (`Skip to main content`), semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, single `<h1>`, visible `:focus-visible` outlines (not clipped by `overflow`/`clip-path`), and >= 44×44px touch targets.
- **Critical Rendering Path**: Never use `@import` inside CSS. Use `<link rel="preconnect">` for external fonts, `type="module"` or `defer` for scripts, `fetchpriority="high"` (no `loading="lazy"`) on the LCP hero image, and `loading="lazy" decoding="async"` with explicit dimensions/`aspect-ratio` on below-the-fold images.
- **Browser Support Rule**: Baseline Widely Available needs no fallback; Newly/Limited features (`animation-timeline`, `closedby`, `overlay`, `startViewTransition`, `commandfor`) must always degrade gracefully or feature-detect cleanly.
