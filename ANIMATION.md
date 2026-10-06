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

## 3. Reduced Motion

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
3. Static editorial layouts remain fully functional and accessible.
