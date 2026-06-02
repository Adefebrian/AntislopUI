# AntiSlopUI

A creative-development plugin for building interactive, immersive, awwwards-grade animated websites in React and Next.js. One powerful skill plus an eight-agent studio team, tuned for one-shot vibecoding of sites with smooth scroll, scroll reveals, parallax, custom cursors, magnetic and proximity effects, text reveals, page transitions, and a built-in anti-slop design system.

Author: brian.

## What it does

AntiSlopUI loads when you ask for an animated, immersive, or "aesthetic" front-end and gives Claude a grounded playbook: real, verified APIs and real awwwards patterns, plus an opinionated design system so the output looks hand-built, not generic.

Every API and pattern in this plugin was researched from primary sources: the official docs for GSAP, Lenis, Motion (Framer Motion), Anime.js, and ZProximity, and the source code of 14 awwwards-style repositories. No invented props or imports.

## The stack it builds on

- Next.js (App Router) + TypeScript + Tailwind CSS
- GSAP + ScrollTrigger + SplitText (`@gsap/react` `useGSAP`)
- Lenis smooth scroll
- Motion for React (package `motion`, import `motion/react`)
- Optional: Anime.js v4, ZProximity (`z-proximity-engine`)
- Optional component sources: Tripled UI, UseLayouts, GoeyToast

## What is inside

A single skill, `antislopui`, with a lean orchestrator (`SKILL.md`) and eleven reference files:

- `setup.md` : Next.js + Tailwind foundation, the canonical Lenis + GSAP `SmoothScrollProvider`, fonts, reduced-motion.
- `smooth-scroll.md` : Lenis options and patterns, ScrollSmoother alternative.
- `scroll-animation.md` : ScrollTrigger, parallax, pinning, horizontal scroll, scroll-driven video, theme-on-scroll.
- `motion-react.md` : the Motion API spine, variants, gestures, AnimatePresence, layout, scroll-linked values.
- `text-effects.md` : SplitText reveals, scramble/cipher, gradient text, morphing, ticker, typewriter.
- `cursor-magnetic.md` : custom cursor, magnetic buttons, eye-follow, sticker velocity-push.
- `zproximity.md` : the full ZProximity engine API and presets.
- `micro-interactions.md` : buttons, underline wipes, image hover zoom, card spread, marquees, nav.
- `page-transitions-preloader.md` : preloaders, route transitions, scribble/curtain wipes, shared-element.
- `gsap-plugins.md` : full GSAP plugin and utility surface.
- `anime.md` : complete Anime.js v4 API.
- `component-libraries.md` : Tripled, UseLayouts, GoeyToast.
- `effects-catalog.md` : ~73 effect recipes (SV-Animations + Svelte Magic) for React.
- `patterns-recipes.md` : signature awwwards techniques from the reference repos.
- `design-principles.md` : the anti-slop design system, easing palette, timing, color, typography, performance, accessibility.

## The agent team

Eight specialist roles (full briefs in the skill at references/agent-team.md) develop a project professionally and in parallel, dispatched as subagents by Claude. Each carries a grounding contract (consult the AntiSlopUI references, never invent an API), so zero-hallucination holds across the team.

- `antislopui-creative-director` : plans the build, art direction, the 2-3 signature moves, and the delegation plan. Runs first.
- `antislopui-frontend-architect` : Next.js + Tailwind scaffold, smooth-scroll provider, fonts, tokens, reduced-motion, section mount points.
- `antislopui-animation-specialist` : deep GSAP and Anime.js animation, entrance and text choreography, SVG draw and morph, easing craft.
- `antislopui-motion-specialist` : deep Motion (Framer Motion) declarative React motion, variants, AnimatePresence, layout, motion values.
- `antislopui-parallax-specialist` : deep Lenis, ScrollTrigger scrub and pin, horizontal scroll, scroll-driven video, depth parallax, theme-on-scroll.
- `antislopui-interaction-specialist` : custom cursor, magnetic, ZProximity, hover and micro-interactions.
- `antislopui-uiux-designer` : design system, layout, typography, color, anti-slop critique, accessibility-aware decisions.
- `antislopui-qa-reviewer` : the ship gate. Verifies every API is real, audits performance and accessibility, runs typecheck/build.

Standard flow: director plans, architect scaffolds, the four craft specialists (animation, motion, parallax, interaction) build in parallel using the designer's tokens, the QA reviewer gates the result. For a single effect, the skill is used directly without the team.

## How to use

Once installed, just describe what you want: "build an immersive agency landing page with smooth scroll, a custom cursor, and a horizontal gallery," or "add a mask-line hero reveal and a scroll-driven video." AntiSlopUI plans, delegates to the agent team, and verifies, all grounded in verified patterns.

## Sources and coverage

Every API and pattern is grounded in primary documentation and real awwwards source. No invented APIs.

Libraries covered (and the reference file documenting each):

- GSAP v3 (core, ScrollTrigger, SplitText, ScrollSmoother, Flip, useGSAP): setup.md, scroll-animation.md, text-effects.md
- Lenis smooth scroll: smooth-scroll.md, setup.md
- Motion / Framer Motion: motion-react.md. Note: framer.com/developers documents the Framer no-code site builder, not the animation library, so the real library Motion (motion.dev, package `motion`, import `motion/react`) is what this plugin uses.
- Anime.js v4: anime.md
- ZProximity (z-proximity-engine): zproximity.md
- UseLayouts: component-libraries.md
- GoeyToast: component-libraries.md
- Tripled UI: component-libraries.md
- SV-Animations and Svelte Magic: Svelte-specific, so their effects were captured as React-reproducible recipes in effects-catalog.md and text-effects.md

Reference repositories used for anti-slop patterns: motion-website, Truus.co, splyt, the-line-awwwards-SOTM, gentlerain.ai, JeskoJets, Flow-Party, mojito, otis-valen, lemontree-studio, 0xGajendra/awwwards, ochi.design clone, ZProximityEngine, the-line-studio. Extracted patterns include the Lenis + GSAP ticker wiring, SplitText line and char reveals, horizontal scroll, scroll-driven video, converging two-image parallax, custom cursor, magnetic, eye-follow, sticker velocity-push, marquees, two-bar underline wipes, image hover zoom, and scribble page transitions.

## Credits

AntiSlopUI by brian (Ade Febrian). GitHub https://github.com/Adefebrian, Instagram https://www.instagram.com/artificalbrian/. Built from primary documentation and real awwwards source for zero-hallucination accuracy.
