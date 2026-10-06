# Design System Specification

## 1. Visual Philosophy

* **Minimal, Editorial, Technical, Cinematic.**
* No generic SaaS gradient blobs, no excessive glassmorphism, no template cards.
* High contrast, precision monospace accents, and spacious editorial layout.

---

## 2. Color Tokens

```css
:root {
  /* Canvas & Surfaces */
  --color-bg-canvas: #0a0c10;    /* Deep obsidian foundation */
  --color-bg-surface: #12151c;   /* Elevated surface */
  --color-bg-card: #181c25;      /* Interactive card surface */
  --color-bg-subtle: #212634;    /* Subtle hover/badge backing */

  /* Borders */
  --color-border: #262c3b;       /* Crisp hairline border */
  --color-border-hover: #3b445b; /* High-contrast border state */

  /* Text Hierarchy */
  --color-text-primary: #f0f3f8;   /* Bright readable white */
  --color-text-secondary: #9da7be; /* Muted editorial slate */
  --color-text-muted: #64708a;     /* Monospace metadata grey */

  /* Accents */
  --color-accent-amber: #e5a93c;   /* Warm technical ochre */
  --color-accent-blue: #3b82f6;    /* Cambridge pedagogical blue */
  --color-accent-emerald: #10b981; /* Live system indicator green */
}
```

---

## 3. Typography Hierarchy

* **Display**: Clean grotesque sans-serif with tight tracking (`tracking-tight`).
* **Headings**: Semibold, deliberate line-height, paired with uppercase monospace category tags.
* **Body**: High-legibility text with relaxed line-height (`leading-relaxed`).
* **Technical Metadata**: Monospace (`JetBrains Mono`, `SF Mono`, `Menlo`) for dates, badges, coordinates, and code.

---

## 4. Accessibility (WCAG 2.2 AA)

* **Contrast**: All text satisfies or exceeds 4.5:1 ratio against background.
* **Focus States**: High-contrast 2px amber outline (`:focus-visible`).
* **Keyboard Nav**: Full keyboard operability on navigation, forms, and cards.
* **Reduced Motion**: Explicit `@media (prefers-reduced-motion: reduce)` rules disable WebGL loops and smooth scroll animations.

