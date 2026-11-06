# Content Authoring Guide

All written content is isolated in `src/content/` and validated against Astro Content Collections schemas defined in `src/content.config.ts`.

---

## 1. Adding a Book / Journal Post

Create a new file in `src/content/books/<slug>.md`:

```markdown
---
title: "Article Title"
description: "A 1-2 sentence executive summary."
pubDate: 2026-10-06
category: "Computer Science" # Must be one of: Education | Computer Science | AI | Technology | Public Policy | Learning Design
tags: ["Tag1", "Tag2"]
featured: false
draft: false
---

# Article Content in Markdown or MDX
```

---

## 2. Adding a Project to C — Code

Create a new file in `src/content/code/<slug>.md`:

```markdown
---
title: "Project Name"
description: "Short project summary."
category: "Educational Technology"
technologies: ["Python", "Astro", "TypeScript"]
githubUrl: "https://github.com/..." # optional
liveUrl: "https://..."             # optional
year: 2026
featured: true
---

## Overview
Context, Problem, Approach, and Results.
```

---

## 3. Adding a Design Case Study to D — Design

Create a new file in `src/content/design/<slug>.md`:

```markdown
---
title: "Case Study Title"
description: "Short summary of the design problem."
category: "Learning Design"
tools: ["Visible Thinking Routines", "Design Thinking"]
year: 2026
featured: true
---

## Problem & Pedagogical Intent
...
```

---

## 4. Updating the Canonical Resume

To add new positions, qualifications, or credentials:
1. Open `src/data/resume.json`.
2. Add the verified factual entry under `experience`, `education`, `skills`, or `certifications`.
3. Run `npm run build` to verify types.
4. The website will automatically reflect the updated details across all pages.

