# Grumble Retro Burger Restaurant Design System (Bahrain)

This document outlines the core design tokens, typography hierarchy, spacing scale, animation timings, transition rules, asset policies, and quality guidelines for the Grumble single-page website.

---

## 1. Design Tokens (CSS Variables)

Define these tokens as CSS custom properties under the `@theme` block in the main stylesheet (`src/index.css`). Never hardcode hex values in the React codebase.

| Variable Name | Hex Value | Color Role / Description |
| :--- | :--- | :--- |
| `--color-paper` | `#F2E6CF` | Primary background canvas (warm yellow-cream paper) |
| `--color-paper-2` | `#EAD9B8` | Darker paper shading (cards, panels, and borders) |
| `--color-ink` | `#241C15` | Text, borders, stroke lines — the primary "ink" tone |
| `--color-ketchup` | `#D64526` | Accent red (primary alerts, warnings, and tomato colors) |
| `--color-ketchup-2` | `#A6331A` | Dark red shading for contrast and borders |
| `--color-mustard` | `#E8A93C` | Accent yellow (buttons, cheese highlight, and splash graphics) |
| `--color-pickle` | `#6B8E4E` | Accent green (status tags and organic pickle illustration highlights) |
| `--color-pickle-2` | `#4E6B37` | Darker green shading |
| `--color-bun` | `#C97D3E` | Golden brown shading (bread crumbs and toast borders) |
| `--color-tape` | `#F5E6B8` | Translucent masking tape color for borders and frame stickers |
| `--color-cream` | `#FBF6E9` | Warm card canvas background |

---

## 2. Typography Rules

Maintain strict typographic roles across the website to keep hierarchy clean and punchy.

*   **Poster Font (Bungee)**: Reserved for **headlines only**. Used in all lowercase or all uppercase (bold scrawl), tight tracking, and low line-height. Never use for body copy, subheaders, or list details.
    *   *CSS Variable*: `--font-poster` / `font-poster`
*   **Marker Font (Permanent Marker)**: Reserved for **handwritten accents, speech bubble text, and doodle callouts only**. Slightly rotated or offset to preserve the tactile physical-scrapbook identity.
    *   *CSS Variable*: `--font-marker` / `font-marker`
*   **Body Font (Nunito)**: Used for **everything else** — navigation links, paragraph stories, menu items description, details cards, maps, and receipt items.
    *   *CSS Variable*: `--font-body` / `font-body`

---

## 3. Spacing Scale

Our spacing scale is built on a `4px` base unit, ensuring consistent breathing room and alignment density.

*   `--spacing-4`: `4px`
*   `--spacing-8`: `8px`
*   `--spacing-12`: `12px`
*   `--spacing-16`: `16px`
*   `--spacing-20`: `20px`
*   `--spacing-24`: `24px`
*   `--spacing-28`: `28px`
*   `--spacing-32`: `32px`
*   `--spacing-40`: `40px`
*   `--spacing-48`: `48px`
*   `--spacing-64`: `64px`
*   `--spacing-116`: `116px`

---

## 4. Animation Timing Conventions

Across the website, GSAP animations must adhere to these standard timing and easing curves:
*   **Entrance Animations**: `0.6s` to `0.8s` with `power2.out` or `power3.out` easing.
*   **Spring / Wobble Settles**: `0.8s` to `1.2s` with `elastic.out(1, 0.75)` for interactive clicks.
*   **Continuous Idle Floating**: `4s` to `6s` looped sine curve (`yoyo: true, repeat: -1, ease: "sine.inOut"`).
*   **Reduced Motion**: Check `(prefers-reduced-motion: reduce)` media query. In React + GSAP, use `gsap.matchMedia()` to skip animations or snap directly to the final state.

---

## 5. Scene Transition Rules

Scenes must visually connect to each other.
*   **Never end a scene with a hard horizontal cut.**
*   At least one element must intentionally break the boundary and bleed into the next scene to guide the eye downward:
    *   *Mascots*: Peeking over borders or waving from the bottom.
    *   *Fries / Pickles*: Scattered across scene dividers.
    *   *Doodle Arrows*: Pointing downwards to the next heading.
    *   *Sauce Smears / Drips*: Cheesy drips melting down, ketchup splatters.
    *   *Typography / Washi Tape*: Tapes overlapping border seams.

---

## 6. Asset Reuse Rules

To prevent sticker overload and preserve visual novelty:
*   Do not place every asset in every scene.
*   Each scene should introduce a different, tailored combination of doodles, stickers, and layouts.
*   Certain specific stickers (like the *Best Seller* seal or the *Ka-Boom* badge) should appear **only once** on the page.

---

## 7. Quality Gate

Before considering any scene complete, verify:
1.  **Strong Focal Point**: Each section has a clear visual anchor.
2.  **No Obvious Empty Areas**: Dense, collage-like compositions without awkward spacing.
3.  **No Generic Layouts**: Off-grid placement, slight card rotations (`-4deg` to `5deg`), overlapping elements.
4.  **Handcrafted Composition**: Wobbly ink outlines (`hand-drawn-wobble` filter) and paper-cut textures.
5.  **Intentional Overlaps**: Correct layer ordering (Z-indices) to mimic peel-and-stick layering.
6.  **Typography Hierarchy**: Proper implementation of Bungee, Permanent Marker, and Nunito fonts.
7.  **Storytelling Stickers**: Stickers must label or enhance nearby content, never float randomly without context.
