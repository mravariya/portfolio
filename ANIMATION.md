# Animation & 3D Specification

## 1. Animation Ownership

| Library / Engine | Responsibility |
| :--- | :--- |
| **CSS Transitions** | Hover states, border color shifts, focus rings, opacity |
| **Lenis** | Inertial smooth window scrolling with cubic bezier pacing |
| **GSAP** | Color interpolations and timeline transitions between facets |
| **Three.js** | 3D polyhedral core, particle constellations, dynamic camera orbit |

---

## 2. Three.js Spatial Core (`ThreeHero.astro`)

The hero 3D experience visualizes the 5 facets of Mahesh's professional evolution:
1. **01 Educator**: Cambridge International CS, inquiry matrices.
2. **02 Technologist**: Algorithmic particle structures, AI data grids.
3. **03 Designer**: Geometric wireframes, learning space scaffolding.
4. **04 Builder**: High-intensity hackathon prototyping nodes.
5. **05 Policy Thinker**: Algorithmic accountability and civic network graphs.

### Interaction Features
- **Mouse Damping**: Subtly tilts and orbits with cursor movement.
- **Facet Buttons**: Selecting a facet triggers GSAP material color interpolation and sets camera target.
- **Graceful Fallback**: If WebGL is not supported, renders an editorial fallback card.

---

---

## 3. GSAP Scrubbed Bento Gallery (`ScrubbedBentoGallery.astro`)

The B — Blogs exhibition uses an asymmetrical bento grid driven directly by **GSAP ScrollTrigger** with real-time scrub inertia (`scrub: 1`):

* **Asymmetrical Bento Structure**:
  * **[B.01 // Lead Flagship]**: Spans 7 columns with an editorial pull-quote, reading time, and primary focus.
  * **[B.02 // Applied AI]**: Spans 5 columns with a live interactive Socratic telemetry framework preview.
  * **[B.03 // Public Policy]**: Spans 5 columns featuring Takshashila Institution algorithmic accountability insights.
  * **[B.04 // Learning Design]**: Spans 7 columns featuring the Harvard Project Zero Visible Thinking 3-pillar matrix.
  * **[B.05 // Maker Pedagogy]**: Panoramic 12-column bento banner covering nationwide Devfolio and MLH hackathons with Google, People+AI, and Sahamati.

* **ScrollTrigger Scrub Dynamics**:
  * Tracks progress through `#bento-scrub-container`.
  * Multi-column differential parallax:
    * `Column A` cards scrub smoothly with positive Y momentum (`y: 35px` to `y: -25px`, `scale: 0.98` to `1.0`).
    * `Column B` cards scrub with opposing negative Y momentum (`y: -30px` to `y: 25px`).
  * Live Telemetry: A dynamic scrub bar and percentage meter display exact scrollport progress in real-time.

---

## 4. Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
When reduced motion is requested by the OS:
1. Lenis smooth scrolling is completely disabled; native scroll is preserved.
2. Three.js animation loops are bypassed.
3. GSAP ScrollTrigger scrubbing is bypassed; the bento cards render in a static, fully accessible CSS grid.


