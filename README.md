<div align="center">

# AntiSlopUI

### Ship awwwards-grade, immersive animated websites in React and Next.js, with motion that looks hand-built by a studio, never generic.

[![license](https://img.shields.io/badge/license-MIT-0a0a0a)](./LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-plugin-5b46f5)](https://code.claude.com/docs/en/plugin-marketplaces)
[![by](https://img.shields.io/badge/by-Ade%20Febrian-ff5c2b)](https://github.com/Adefebrian)

A Claude Code and Cowork plugin: **one powerful skill, four slash commands, and an eight-agent studio team**, grounded in the real docs for GSAP, Lenis, Motion (Framer Motion), Anime.js, and ZProximity, and in the source of 14 awwwards-style builds. Zero invented APIs.

</div>

---

## Why AntiSlopUI

> Generic motion is worse than no motion.

Most AI-built sites look the same: everything fades up 20px on scroll, the same ease on every element, a drop shadow on every card, centered single-column everything. AntiSlopUI refuses that.

It builds with intent: an expressive easing signature, oversized type as the hero, mask-clipped line reveals, smooth scroll, pinned and horizontal sections, scroll-driven video, custom cursors, magnetic and proximity effects, and a few precise signature moves per page while everything else stays quiet. Every API it writes is verified against the real library docs, so the output runs, not just compiles.

---

## Quickstart

**Claude Code**

```bash
claude plugin marketplace add Adefebrian/AntislopUI
claude plugin install antislopui@antislopui
```

Or inside an interactive session:

```text
/plugin marketplace add Adefebrian/AntislopUI
/plugin install antislopui@antislopui
```

**npm / npx**

```bash
npx antislopui install      # copy the plugin into the current folder
npx antislopui path         # print the bundled plugin path
```

**Cowork**

Download the packaged plugin and press Save plugin on the card. The skill triggers on any request to build an animated, immersive, or awwwards-style front-end.

---

## Slash commands (Claude Code)

Once installed, AntiSlopUI adds four commands, namespaced under the plugin. Use them to go from idea to shipped, or to modernize what you already have.

**Build a new site from scratch: define, then plan, then build.**

```text
/antislopui:define an immersive portfolio for a 3D motion designer, dark and bold, one signature WebGL moment
/antislopui:plan
/antislopui:build
```

- `/antislopui:define <description>` locks the concept, palette, type, and the 2 to 3 signature moves.
- `/antislopui:plan` turns the brief into an ordered build plan with a delegation map for the agent team.
- `/antislopui:build` executes the whole build with the studio team and a QA gate.

**Redesign and modernize an existing project.**

```text
/antislopui:redesign ./my-next-app  raise it to awwwards-grade without changing the content
```

`/antislopui:redesign <path or description>` explores the codebase, runs an anti-slop critique, proposes a modernization plan, and implements it incrementally while preserving your content and framework.

**Ad-hoc, call the skill directly.**

```text
/antislopui:antislopui add a mask-line hero reveal and a scroll-driven video to this page
```

---

## Prompt playbook

Copy, paste, adapt. The more concrete you are about palette, type, and the signature moves, the better the result. Each prompt names AntiSlopUI so the skill engages.

### One-shot builds by design concept

**Neo-brutalist agency**

```text
Build a neo-brutalist agency site with AntiSlopUI. Raw oversized grotesk type,
hard 2px borders, zero rounded corners, off-white #f5f5f0 on near-black #0e0e10
with one electric-blue accent. Signature moves: a steps(1) jitter on hover, a
marquee of services in massive type, and per-letter text reveals on scroll.
Blunt and confident. Honor reduced motion.
```

**Editorial, kinetic typography**

```text
Build an editorial magazine landing with AntiSlopUI. A huge serif display face
paired with a mono caption face, a strict 12-column grid that breaks once in
the hero. Signature moves: SplitText mask-line reveals, a pinned section where
a headline scrubs through words as you scroll, and converging two-image
parallax. Cream and ink with one red accent.
```

**Minimal Swiss studio**

```text
Build a minimal Swiss-style studio site with AntiSlopUI. Maximum whitespace, a
single sans family, a strict grid, near-black on white, no accent color. Motion
is restrained: one mask-line hero reveal, subtle image parallax, and a quiet
magnetic CTA. Nothing decorative. Honor reduced motion.
```

**Cinematic luxury fashion**

```text
Build a cinematic luxury fashion lookbook with AntiSlopUI. Full-bleed imagery,
slow elegant motion, thin uppercase type with wide letter-spacing. Signature
moves: a scroll-driven hero video pinned for one viewport, image clip-path
reveals, and a horizontal lookbook gallery. Charcoal and bone with gold
hairlines. Easing signature: expo.out, slow and deliberate.
```

**3D / WebGL hero**

```text
Build an immersive product site with AntiSlopUI featuring a WebGL hero: use the
water-ripple ping-pong shader pattern so the hero title distorts under the
cursor, then flow into Lenis smooth scroll with depth-parallax sections. Deep
navy with a cyan accent. Lazy-init the WebGL with IntersectionObserver and ship
a reduced-motion static fallback.
```

**Cyberpunk terminal**

```text
Build a cyberpunk dark launch page with AntiSlopUI. Monospace type, scanline
texture, neon on black (#05060a with acid-green and magenta). Signature moves:
a ZProximity cipher that decrypts headings near the cursor, a glitch text
flicker, and an audio-visualizer bar row in the nav. One or two loud moments,
the rest quiet.
```

**Playful bento startup**

```text
Build a playful startup landing with AntiSlopUI using a bento-grid hero.
Rounded cards, springy motion, a bright multi-accent palette on off-white.
Signature moves: staggered bento reveals with elastic.out, a magnetic primary
CTA, and a number-ticker stats row. Orchestrate with Motion variants.
```

**Personal portfolio (ochi spirit)**

```text
Build a personal portfolio with AntiSlopUI in the ochi.design spirit. Huge
uppercase grotesk, a custom eye-follow cursor, and fill-from-bottom buttons.
Signature moves: per-character hover reveals on project titles, a marquee
banner, and a two-bar underline wipe on links. Near-black and cream with one
orange accent.
```

**SaaS product landing**

```text
Build a modern SaaS product landing with AntiSlopUI. Clean and trustworthy, a
geometric sans, soft off-white sections with a single indigo accent. Signature
moves: whileInView reveals (once), a pinned feature section with a scrubbed
product mock, and a subtle scroll progress bar. Calm and professional. Honor
reduced motion.
```

**Scrollytelling brand story**

```text
Build a scrollytelling brand story with AntiSlopUI. Full-screen chapters pinned
one at a time, each cross-fading into the next as you scroll, with a sticky nav
that shifts theme per chapter. Signature moves: ScrollTrigger pinned scenes,
SplitText line reveals per chapter, and a scroll-driven background color shift.
Editorial serif, warm neutral palette.
```

**Immersive restaurant**

```text
Build an immersive restaurant site with AntiSlopUI. Warm and appetizing: a
high-contrast serif, deep espresso and cream with a saffron accent. Signature
moves: parallax dish photography, a marquee of the menu in big type, and a
horizontal gallery of plates. Lenis smooth scroll, image clip-path reveals.
```

**Music / artist release**

```text
Build an immersive artist and album site with AntiSlopUI. Moody and full-bleed,
condensed display type, near-black with a single hot-pink accent. Signature
moves: a scroll-driven hero video, a ZProximity fill-text heading that lights up
from the cursor, and a marquee of tour dates. One bold visual, rest quiet.
```

### Signature moves (drop into an existing page)

```text
Add a GSAP SplitText hero where each line rises from behind a mask with
expo.out, then reveal the hero image with an expanding clip-path.
```

```text
Make the projects section a pinned horizontal scroll, and decode each card
title with a ZProximity cipher as the cursor gets near.
```

```text
Add a custom cursor that grows on links plus a magnetic CTA button, gated to
fine-pointer devices so touch and keyboard are unaffected.
```

```text
Drive the hero video frame by frame from scroll position, pinned, and add a
two-bar underline wipe on the nav links.
```

### Pull from real awwwards patterns

```text
Use the converging two-image parallax and the sticker velocity-push patterns
from AntiSlopUI for the about and footer sections.
```

```text
Build the macOS-style dock nav with ZProximity: nearest icon scales and goes
magnetic, neighbors repel, locked to the x axis.
```

### Polish, audit, fix

```text
This hero feels flat and templated. Critique it against the AntiSlopUI
anti-slop design system and give concrete type, color, spacing, and motion fixes.
```

```text
Audit my animation code with AntiSlopUI: flag any invented GSAP or Motion API,
any property that triggers layout in a scroll or pointer path, any missing
reduced-motion path, and any property driven by two libraries at once.
```

```text
Convert this generic fade-up-everything page into something with intent: one
signature move per section and a single consistent easing signature.
```

### Direct the studio team

```text
Plan this build with the creative director first, then have the frontend
architect scaffold, the animation, motion, parallax, and interaction
specialists build in parallel, and the QA reviewer gate the result before done.
```

```text
Use the parallax specialist for a depth-layered hero and the interaction
specialist for a magnetic dock nav. Keep the easing signature consistent.
```

---

## What you get

**One skill, `antislopui`**, a lean orchestrator with 16 grounded references:
`setup`, `smooth-scroll`, `scroll-animation`, `motion-react`, `gsap-plugins`, `anime`, `text-effects`, `cursor-magnetic`, `zproximity`, `micro-interactions`, `page-transitions-preloader`, `component-libraries`, `effects-catalog`, `patterns-recipes`, `design-principles`, `agent-team`.

**Four slash commands**: `/antislopui:define`, `/antislopui:plan`, `/antislopui:build`, `/antislopui:redesign`.

**Eight specialist agents**, a studio team that builds and reviews in parallel:

| Agent | Owns |
| :--- | :--- |
| `creative-director` | Plan, art direction, the 2-3 signature moves, delegation |
| `frontend-architect` | Next.js + Tailwind, the Lenis + GSAP smooth-scroll foundation, tokens |
| `animation-specialist` | GSAP and Anime.js timelines, text reveals, SVG draw and morph |
| `motion-specialist` | Motion (Framer Motion): variants, AnimatePresence, layout, motion values |
| `parallax-specialist` | Lenis, ScrollTrigger, pin, horizontal scroll, scroll-driven video, depth |
| `interaction-specialist` | Custom cursor, magnetic, ZProximity, micro-interactions |
| `uiux-designer` | Design system, layout, typography, color, anti-slop critique |
| `qa-reviewer` | The ship gate: verifies every API, audits performance and accessibility |

---

## The stack it masters

| Library | What AntiSlopUI does with it |
| :--- | :--- |
| **GSAP + ScrollTrigger** | scrub timelines, pinning, horizontal scroll, scroll-driven video, SplitText, Flip, MorphSVG, DrawSVG, MotionPath, Physics2D |
| **Lenis** | smooth scroll wired into the GSAP ticker, one source of truth |
| **Motion (Framer Motion)** | variants, gestures, AnimatePresence, layout and shared-element, scroll-linked motion values |
| **Anime.js v4** | standalone timelines, SVG draw and morph, draggables, text split |
| **ZProximity** | magnetic, tilt, repel, cipher, dock, fill-text proximity effects |
| **Tripled, UseLayouts, GoeyToast** | curated component sources, always restyled to your brand |

---

## How it works

For a full build, AntiSlopUI runs like a studio: the **creative director** locks the concept and the few signature moves, the **frontend architect** scaffolds the smooth-scroll foundation, the four craft specialists (**animation, motion, parallax, interaction**) build their sections in parallel from the designer's tokens, and the **QA reviewer** gates the result. Every role consults the grounded references and never invents an API, so the zero-hallucination guarantee holds across the whole team.

For a single effect, the skill is used directly without the team.

---

## Validate locally

```bash
claude plugin validate .                      # validates marketplace.json
claude plugin validate ./plugins/antislopui   # validates the plugin and its frontmatter
```

See [PUBLISH.md](./PUBLISH.md) for releasing to GitHub, the Claude Code marketplace, and npm.

---

## Credits

**AntiSlopUI** by **brian (Ade Febrian)**.
GitHub [@Adefebrian](https://github.com/Adefebrian) | Instagram [@artificial.brian](https://www.instagram.com/artificial.brian/)

Built from primary documentation and real awwwards source for zero-hallucination accuracy.

## License

[MIT](./LICENSE)
