# Mahesh Ravariya — Portfolio & Digital Sanctuary

> **Educator × Technologist × Designer × Builder × Policy Thinker**  
> High-performance static web application built with **Astro 5**, **Tailwind CSS v4**, **TypeScript**, and **GSAP**.

---

## 📑 Table of Contents

1. [Content Management Quick Reference](#-content-management-quick-reference)
2. [Image & Asset Storage](#-image--asset-storage)
3. [Content Templates & Frontmatter Guides](#-content-templates--frontmatter-guides)
   - [1. Articles (`src/content/articles/`)](#1-articles-srccontentarticles)
   - [2. Books & Reading Sanctuary (`src/content/blog/`)](#2-books--reading-sanctuary-srccontentblog)
   - [3. Code & Workouts (`src/content/projects/`)](#3-code--workouts-srccontentprojects)
   - [4. Design & Bento Showcase (`src/content/design/`)](#4-design--bento-showcase-srccontentdesign)
   - [5. Findings & Fieldwork (`src/content/findings/`)](#5-findings--fieldwork-srccontentfindings)
   - [6. Education Curricula (`src/content/education/`)](#6-education-curricula-srccontenteducation)
4. [Building & Zipping for Cloudflare Pages](#-building--zipping-for-cloudflare-pages)
5. [Local Development Commands](#-local-development-commands)

---

## 📂 Content Management Quick Reference

| Section | Route | Directory on Disk | Markdown Schema Key | Key Visual Features |
| :--- | :--- | :--- | :--- | :--- |
| **Articles** | `/articles` | `src/content/articles/` | `articles` | Typist Hero (`A for {Article}`), Top 2 Pinned Hero, 3-Col Grid with Load More, Category/Subcategory & Tag pills |
| **Books** | `/books` | `src/content/blog/` | `blog` | 3D Tactile Bookshelf with randomized book dimensions & spines, 3D Book Open Modal, Tag filters |
| **Code** | `/code` | `src/content/projects/` | `projects` | Retro OS Brutalist window, Top 3 Pinned high-intensity cards, scroll-revealed older repositories |
| **Design** | `/design` | `src/content/design/` | `design` | Asymmetrical "Weird Brick" Bento Gallery, Top 3 Pinned showcase cards, Chronological latest-to-oldest archive |
| **Findings** | `/findings` | `src/content/findings/` | `findings` | Typist Hero (`F for {Findings}`), Top 2 Pinned fieldwork reports, Status indicators, Partner tags |
| **Education** | `/education` | `src/content/education/` | `education` | Cambridge IGCSE / A-Level Mastery & Teacher Professional Development modules |

---

## 🖼️ Image & Asset Storage

Place all your photos, book covers, and project previews in the `public/` directory so they are served directly:

```
public/
├── images/
│   ├── covers/          # Book covers, article headers, findings hero images
│   │   ├── my-book.jpg
│   │   └── essay-hero.png
│   ├── projects/        # Code screenshots, architecture diagrams, UI mockups
│   │   └── compiler-arch.png
│   └── design/          # High-resolution design mockups, renders, posters
│       └── bento-hero.png
├── logo.png             # Site favicon and brand mark
└── avatar/              # Profile portraits
```

### Referencing Images in Frontmatter:
Always reference images using an absolute URL starting with `/`:
```yaml
image: "/images/covers/my-book.jpg"
```
Or in Markdown text:
```markdown
![System Architecture Diagram](/images/projects/compiler-arch.png)
```

---

## 📝 Content Templates & Frontmatter Guides

Copy and paste the templates below directly into new `.md` (or `.mdx`) files in their respective folders.

---

### 1. Articles (`src/content/articles/`)

> **Location:** `src/content/articles/your-article-slug.md`  
> **URL:** `https://your-domain/articles/your-article-slug`

#### Features:
- Top **2 pinned articles** (`pinned: true`) are displayed in the high-profile 2-column hero cards at the top.
- The remaining articles are rendered in a 3-column responsive grid (6 per batch) sorted from latest to oldest with an interactive **Load More** button.
- Shows categorized badges: `Category / Subcategory` (e.g. `Education / Pedagogy`) and tag chips `['Tag 1', 'Tag 2']`.

#### Markdown Template:
```markdown
---
title: "The Architecture of Algorithmic Accountability in Public Infrastructure"
description: "Examining statutory transparency requirements, audit trails, and automated decision verification in public platforms."
pubDate: 2026-03-15
category: "Technology Policy"
subCategory: "Algorithmic Governance"
tags:
  - "Public Policy"
  - "AI Ethics"
  - "Civic Tech"
  - "Auditing"
image: "/images/covers/editorial-1.svg"
imageAlt: "Diagram representing algorithmic governance and audit pathways"
pinned: true
draft: false
---

## Executive Abstract

Write your article introduction here. You can use standard Markdown formatting:
- Headings (`##`, `###`)
- Bullet lists and numbered lists
- Inline code blocks and syntax-highlighted code fences
- Blockquotes and callouts

## Core Arguments

Explain your thesis and empirical analysis...

```python
# Code snippets are supported with syntax highlighting
def verify_audit_trail(decision_log: list) -> bool:
    return all(entry.has_signature() for entry in decision_log)
```

## Conclusion & Recommendations

Summarize key findings and policy recommendations.
```

---

### 2. Books & Reading Sanctuary (`src/content/blog/`)

> **Location:** `src/content/blog/your-book-slug.md`  
> **URL:** `https://your-domain/books/your-book-slug`

#### Features:
- Appears on the **interactive 3D Bookshelf** at `/books`.
- Each book dynamically generates a unique tactile spine with randomized realistic dimensions (thickness, height), paper grain texture, and foil accents.
- Clicking a book triggers a smooth **3D Book Opening modal** that flips open without backwards or reversed text, revealing your reading notes, key takeaways, and favorite quotes.
- Also switchable to **Blog Mode** for a traditional chronological list of book notes.

#### Markdown Template:
```markdown
---
title: "The Design of Everyday Things"
description: "A masterclass in human-centered design, affordances, signifiers, and feedback loops across physical and digital products."
pubDate: 2026-02-20
category: "Design Systems"
subCategory: "Cognitive Ergonomics"
tags:
  - "Design"
  - "Ergonomics"
  - "Psychology"
  - "Systems Thinking"
image: "/images/covers/everyday-things.jpg"
imageAlt: "Front cover of The Design of Everyday Things by Don Norman"
featured: true
draft: false
---

## Book Overview & Core Thesis

- **Author:** Don Norman
- **Published:** 2013 (Revised Edition)
- **Status:** Finished Reading

A brief overview of why you picked up this book and the mental model it transformed...

---

## 🔑 Core Takeaways

1. **Affordances vs. Signifiers:** What an object can do versus where the user perceives the interaction should happen.
2. **The Gulf of Execution & Evaluation:** Designing feedback loops that eliminate user anxiety and cognitive friction.
3. **Root Cause Analysis in Errors:** Human errors are usually system design failures in disguise.

---

## 📖 Chapter Highlights & Synthesis

### Chapter 1: The Psychopathology of Everyday Things
Notes and observations on door handles, light switches, and software UI confusion...

### Chapter 2: The Seven Stages of Action
Forming the goal, specifying the action, executing, perceiving state, interpreting state, and evaluating outcome...

---

## 💡 Favorite Quotes & Reflection

> "Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well that the design is invisible."

Personal reflection on how this book applies to pedagogical design and code architecture...
```

---

### 3. Code & Workouts (`src/content/projects/`)

> **Location:** `src/content/projects/your-project-slug.md`  
> **URL:** `https://your-domain/code/your-project-slug`

#### Features:
- Displayed inside the retro-editorial **OS / Brutalist Repository Window** at `/code`.
- Top **3 pinned repositories** (`pinned: true`) are showcased in the prominent pinned card row with live status indicators, package tags, and performance metric badges.
- Additional repositories are revealed smoothly as you scroll down in latest-to-oldest order.
- Filterable by language/stack (`Python`, `TypeScript`, `Rust`, etc.).

#### Markdown Template:
```markdown
---
title: "Socratic-Tutor: Local LLM Diagnostic Engine"
description: "Pedagogical LLM debugging harness running on Ollama, guiding students through metacognitive debugging rather than providing instant code answers."
category: "Applied AI / Pedagogy"
technologies:
  - "Python"
  - "Ollama"
  - "FastAPI"
  - "TypeScript"
githubUrl: "https://github.com/maheshravariya/socratic-tutor"
liveUrl: "https://socratic-tutor.demo.example.com"
year: 2026
pubDate: 2026-03-01
pinned: true
packageNum: "01 // SocraticAI"
intensity: "PRODUCTION ENGINE"
metric: "98.2% Socratic Precision"
metricColor: "#84cc16"
specs:
  - "Local LLM / Mistral-7B"
  - "Zero-Data Egress"
  - "FastAPI Async"
image: "/images/projects/socratic-arch.png"
---

## 🛠️ System Architecture

Provide a breakdown of how the repository is structured, runtime performance, and system diagrams.

```
[Student Prompt] ──▶ [Intent Classifier] ──▶ [Metacognitive Scaffolder] ──▶ [Socratic Hint]
```

### Key Technical Innovations
- **No Direct Solutions:** Uses custom system prompt constraints to force guided questioning.
- **Privacy-First Inference:** Runs fully offline on Apple Silicon / local GPU nodes.

## 🚀 Getting Started

```bash
git clone https://github.com/maheshravariya/socratic-tutor.git
cd socratic-tutor
pip install -r requirements.txt
python main.py
```
```

---

### 4. Design & Bento Showcase (`src/content/design/`)

> **Location:** `src/content/design/your-design-slug.md`  
> **URL:** `https://your-domain/design/your-design-slug`

#### Features:
- Asymmetrical **"Weird Brick Arrange" Bento Grid Gallery** at `/design`.
- Top **3 pinned articles** (`pinned: true`) populate the hero composition (Hero Large Card, Metric Card, and Editorial Stack).
- All additional articles are listed in the **Chronological Archive** below in latest-to-oldest order.
- Clicking any brick navigates to the dedicated full-length design case study.

#### Markdown Template:
```markdown
---
title: "Visual Thinking Systems: Cambridge Secondary Computing"
description: "A unified pedagogical design language transforming abstract computing concepts into physical, tangible iconography."
category: "Learning Experience Architecture"
tools:
  - "Figma"
  - "TailwindCSS"
  - "Paper Prototyping"
  - "Laser Cutter"
year: 2026
pubDate: 2026-02-18
pinned: true
heroSubtitle: "Transforming abstract logic into tactile cognitive scaffolding."
badge: "PEDAGOGICAL DESIGN"
accent: "#3b82f6"
image: "/images/design/visual-thinking.png"
---

## Design Objective

Describe the user problem, target audience, and pedagogical context...

## Visual Hierarchy & Design System

Detail the design decisions, typography, color harmony, and spatial constraints.

| Token | Specification | Rationale |
| :--- | :--- | :--- |
| **Grid Base** | 8pt Soft Grid | Consistent rhythm across printed cards & digital viewports |
| **Primary Hue** | Deep Indigo (`#1e1b4b`) | High-contrast grounding for cognitive retention |
| **Accent** | Electric Emerald (`#10b981`) | Highlights affirmative logic gates |

## Prototyping & Iteration

Document how the prototypes were tested in real classroom environments...
```

---

### 5. Findings & Fieldwork (`src/content/findings/`)

> **Location:** `src/content/findings/your-finding-slug.md`  
> **URL:** `https://your-domain/findings/your-finding-slug`

#### Features:
- Typing character-by-character hero title with `F` badge (`F for {Findings}`).
- Top **2 pinned findings** (`pinned: true`) featured in a 2-column hero section.
- 3-column responsive layout with category filter pills (`Fieldwork`, `Robotics`, `Hackathons`, `Pedagogy`).
- Displays status badge (`Active`, `Concluded`, `Alpha`), partner tags, and subcategories.

#### Markdown Template:
```markdown
---
title: "ESP32 Maker Robotics: 6-Week High School Engagement Trial"
description: "Empirical study on physical computing kits improving algorithmic debugging intuition across 48 Grade 10 learners."
pubDate: 2026-03-25
year: 2026
category: "Fieldwork"
subCategory: "Maker Robotics"
tags:
  - "Robotics"
  - "ESP32"
  - "Physical Computing"
  - "Pedagogy"
status: "Concluded"
partner: "Ryan Global School × Maker Lab"
image: "/images/covers/editorial-2.svg"
imageAlt: "Students assembling ESP32 microcontroller robotics kits"
pinned: true
draft: false
---

## 🎯 Fieldwork Objective

Outline the research question, sample size, and duration of the empirical study.

## 📊 Methodology & Cohort Setup

- **Sample Size:** 48 Learners (Grade 9 & 10)
- **Duration:** 6 Weeks (12 Sessions)
- **Hardware:** ESP32-S3, HC-SR04 Ultrasonic Sensors, L298N Motor Drivers

## 📈 Key Findings & Quantitative Metrics

1. **Debugging Time Reduction:** Visual hardware feedback reduced logical loop debugging times by 42%.
2. **Engagement Retention:** 94% of learners completed autonomous maze-solving challenge.

## 📝 Observations & Recommendations

Detailed qualitative field notes and pedagogical reflections...
```

---

### 6. Education Curricula (`src/content/education/`)

> **Location:** `src/content/education/your-module-slug.md`  
> **URL:** `https://your-domain/education/your-module-slug`

```markdown
---
title: "Cambridge IGCSE & A-Level Computer Science Mastery"
description: "Complete pedagogical framework for Cambridge 0478, 0984, and 9618 syllabi."
curriculum: "Cambridge Assessment International Education"
focusArea: "Theory of Computer Science & Metacognitive Pseudocode"
featured: true
---

Detailed syllabus breakdown, teaching methodologies, and exam board strategies...
```

---

## 🚀 Building & Zipping for Cloudflare Pages

This portfolio generates **100% pure static HTML/CSS/JS** in the `dist/` folder, making it ultra-fast and fully compatible with Cloudflare Pages Direct Upload.

### Option A: The One-Step Build & ZIP Command (Recommended)

Run this single command in your terminal:

```bash
npm run build:zip
```

**What this does:**
1. Runs `astro build` to compile all static pages, assets, and styles into `dist/`.
2. Packages the entire content of `dist/` into a ready-to-upload archive named **`portfolio-dist.zip`** in the project root.
3. Automatically keeps `portfolio-dist.zip` lean (~7MB) and excludes source code and git files.

---

### Option B: Manual Step-by-Step Build & ZIP

If you prefer running the steps individually:

```bash
# 1. Build static production output
npm run build

# 2. Enter dist and create the ZIP archive with root-level files
cd dist
zip -rq ../portfolio-dist.zip .
cd ..
```

> [!IMPORTANT]
> Always run `zip` from **inside** the `dist/` directory (as shown above with `.`). This guarantees that `index.html` sits directly at the root of the ZIP file, which is required by Cloudflare Pages.

---

### 🌐 Uploading to Cloudflare Pages (Step-by-Step)

1. Log into your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. In the left navigation menu, go to **Compute (Workers & Pages)** > **Overview**.
3. Click the **Create** button and select the **Pages** tab.
4. Click **Upload assets** under *Direct Upload*.
5. Enter your project name (e.g. `mahesh-ravariya-portfolio`).
6. **Upload your archive:**
   - Either drag and drop the `portfolio-dist.zip` file directly into the upload area.
   - Or drag the unzipped `dist` folder directly into the browser window.
7. Click **Deploy site**.
8. Within seconds, your site is live worldwide on Cloudflare's global edge network!
9. *(Optional)* Go to **Custom domains** in the project settings and bind your custom domain (e.g. `mravariya.pw`).

---

### Option C: Direct Wrangler CLI Deployment

If you have Cloudflare's `wrangler` CLI logged in:

```bash
npm run deploy
```

This runs `astro build` and deploys directly to your Cloudflare account.

---

## 💻 Local Development Commands

```bash
# Start local development server with hot reload
npm run dev

# Run static production build
npm run build

# Preview production build locally on http://localhost:4321
npm run preview

# Clean and create ZIP for Cloudflare Pages
npm run build:zip
```

---

## 🛡️ License & Attribution

Designed and engineered for **Mahesh Ravariya**. All rights reserved.
