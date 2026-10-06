# Architecture Specification

## 1. Design & Framework Principles

The website is architected around **Astro** for zero-JS static defaults, content-first delivery, and strict performance targets.

```
Astro Core (Static SSG)
  ├── Typed Resume Layer (src/data/resume.json → src/types/resume.ts)
  ├── Markdown/MDX Collections (src/content/*)
  ├── Isolated Islands (Three.js Hero, Lenis Smooth Scroll)
  └── Standard CSS Design Tokens (Tailwind v4)
```

### Key Decisions
1. **Zero Client-Side SPA bloat**: Standard pages compile to lean, semantic HTML.
2. **Selective Island Architecture**: Heavy libraries (`three`, `gsap`) are loaded strictly where required (Homepage hero) rather than globally across content articles.
3. **Canonical Data Layer**: Factual data resides in `src/data/resume.json`. Modifying `resume.json` automatically updates experience timelines, contact info, skills, and academic sections across the entire site.

---

## 2. Directory Structure

```text
src/
├── components/          # Composable UI elements
│   ├── Header.astro     # Alphabetical A–G navigation
│   ├── Footer.astro     # Contact & privacy statement
│   ├── ThreeHero.astro  # Interactive 3D spatial core
│   ├── ExperienceTimeline.astro
│   ├── EducationCard.astro
│   ├── ProjectCard.astro
│   ├── BlogCard.astro
│   └── SectionHeader.astro
├── content/             # Type-safe Content Collections
│   ├── blog/            # Articles & policy reflections
│   ├── projects/        # Engineering & coding projects
│   ├── design/          # Learning experience design studies
│   ├── education/       # Cambridge & pedagogy frameworks
│   ├── policy/          # Technical public policy briefings
│   └── forge/           # Hackathons & hardware experiments
├── data/
│   ├── resume.json      # Canonical resume JSON
│   └── resume.ts        # Typed export and query helpers
├── layouts/
│   └── BaseLayout.astro # Shell with SEO, JSON-LD, Lenis
├── pages/
│   ├── index.astro      # Cinematic homepage
│   ├── about.astro      # A — About
│   ├── blogs/           # B — Blogs (index & [id])
│   ├── code/            # C — Code (index & [id])
│   ├── design/          # D — Design (index & [id])
│   ├── education/       # E — Education (index & [id])
│   ├── forge/           # F — Forge (index & [id])
│   ├── contact.astro    # G — Get in Touch
│   ├── rss.xml.ts       # RSS feed
│   └── robots.txt.ts    # Search engine crawler directives
├── styles/
│   └── global.css       # Tailwind tokens & typography
└── types/
    └── resume.ts        # Strict TypeScript resume interfaces
```

---

## 3. Data Mapping

| Data Source Field | UI Location | Purpose |
| :--- | :--- | :--- |
| `person.name`, `headline` | Header, Hero, Footer, Meta | Core professional identity |
| `experience` | Home & Education timelines | Verified career record |
| `education` | Home, About, Education cards | Degrees, honors, GPA |
| `skills` | About page | Categorized capability matrix |
| `certifications` | About & Education | Cambridge International credentials |
| `contact` | Header, Footer, Contact page | Direct verified communication |

