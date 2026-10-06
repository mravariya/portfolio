# Design System Specification

## 1. Visual Philosophy

* **Minimal, Editorial, Technical, Cinematic.**
* No generic SaaS gradient blobs, no excessive glassmorphism, no template cards.
* High contrast, precision monospace accents, and spacious editorial layout.

---

## 2. Core Theme Tokens

```css
:root {
  --font-display: "Cormorant Garamond", serif;
  --font-body: "Manrope", sans-serif;
  --font-mono: "Jetbrains Mono", monospace;

  --light-bg: #F5F3EE;
  --light-text: #171717;
  --light-accent: #A65D4E;

  --dark-bg: #111211;
  --dark-text: #E9E6DE;
  --dark-accent: #C77A69;
}
```

### Active Themes
* **Light Theme (`data-theme="light"`)**:
  * Canvas: `#F5F3EE` (warm editorial linen)
  * Primary Text: `#171717` (rich carbon black)
  * Accent: `#A65D4E` (warm terracotta)
  * Surface & Cards: `#EDEAE1` / `#FFFFFF`
  * Borders: `rgba(23, 23, 23, 0.12)`
* **Dark Theme (`data-theme="dark"`)**:
  * Canvas: `#111211` (deep carbon obsidian)
  * Primary Text: `#E9E6DE` (bone warm white)
  * Accent: `#C77A69` (warm terracotta rose)
  * Surface & Cards: `#181918` / `#1E201E`
  * Borders: `rgba(233, 230, 222, 0.12)`

---

## 3. Typography Hierarchy

* **Display (`--font-display`)**: `"Cormorant Garamond", Georgia, serif` for expressive editorial headings, major titles, and pull quotes.
* **Body (`--font-body`)**: `"Manrope", sans-serif` for high-legibility interface copy, paragraphs, and navigation.
* **Monospace (`--font-mono`)**: `"Jetbrains Mono", monospace` for code blocks, badges, dates, telemetry progress, and metadata tags.

---

## 4. Accessibility (WCAG 2.2 AA)

* **Contrast**: All text satisfies or exceeds 4.5:1 ratio against background.
* **Focus States**: High-contrast 2px amber outline (`:focus-visible`).
* **Keyboard Nav**: Full keyboard operability on navigation, forms, and cards.
* **Reduced Motion**: Explicit `@media (prefers-reduced-motion: reduce)` rules disable WebGL loops and smooth scroll animations.

