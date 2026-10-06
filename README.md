# Mahesh Ravariya — Personal Portfolio & Digital Exhibition

> **Educator × Technologist × Designer × Builder × Policy Thinker**

A high-performance personal portfolio and digital exhibition for **Mahesh Ravariya**, built with **Astro**, **TypeScript**, **Tailwind CSS**, **MDX**, **Three.js**, and **GSAP**.

Designed to communicate design thinking, pedagogical expertise, technical rigour, and responsible technology governance to IB schools, Cambridge International leadership, technology hiring managers, and open-source collaborators.

---

## 🏛️ Alphabetical Architecture (A–G)

The site implements an alphabetical information architecture:

* **[A — About](/about)**: Professional identity, pedagogical philosophy, 5 core pillars, and verified skills matrix.
* **[B — Blogs](/blogs)**: Thought leadership and essays on Cambridge CS pedagogy, AI in education, and technical public policy.
* **[C — Code](/code)**: Technical portfolio spanning interactive computational engines, workflow automation, and applied machine learning.
* **[D — Design](/design)**: Learning experience architecture, experiential makerspaces, and visual thinking systems.
* **[E — Education](/education)**: The flagship section for Cambridge/IB leadership: 100% A grades track record, Country Top learner mentorship, Teacher PD, and Cambridge teaching diplomas.
* **[F — Forge](/forge)**: The experimental laboratory: nationwide hackathons with Devfolio and MLH, Google / People+AI / Sahamati partnerships, and physical computing.
* **[G — Get in Touch](/contact)**: Direct channels (`mahesh.g.ravariya@gmail.com`, `+91 7700008211`, Mumbai) and accessible inquiry workflow.

---

## 🔒 Source of Truth: Canonical Resume Data

All factual claims—including school positions (Ryan Global School, Thakur School of Global Education), hackathon training roles (Devfolio, MLH), academic credentials (IGNOU MSc Data Science, IIT Guwahati, The Takshashila Institution, TCET), and Cambridge International teaching qualifications—are fed directly from `src/data/resume.json` through a strictly typed TypeScript layer in `src/types/resume.ts`.

Zero fabricated facts, clients, or achievements.

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation
```bash
git clone <repo-url>
cd portfolio
npm install
```

### Development Server
```bash
npm run dev
```
Open `http://localhost:4321` to view the live site.

### Production Static Build
```bash
npm run build
```
Outputs static files to `dist/`, ready for Cloudflare Pages or static hosting.

### Preview Build Locally
```bash
npm run preview
```

---

## 🌐 Deployment to Cloudflare Pages

1. Link repository to Cloudflare Pages.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Node version: `20` or higher
5. Custom domain: `mravariya.pw`

---

## 📄 Documentation

* [ARCHITECTURE.md](./ARCHITECTURE.md) — System design, data flow, and content collections.
* [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) — Typography, color tokens, and layout guidelines.
* [ANIMATION.md](./ANIMATION.md) — GSAP timelines, Lenis smooth scrolling, and Three.js spatial core.
* [CONTENT.md](./CONTENT.md) — Guidelines for authoring new MDX articles, case studies, and projects.

