# AntiSlopUI

Build interactive, immersive, awwwards-grade animated websites in React and Next.js. AntiSlopUI is a Claude Code / Cowork plugin and marketplace: a powerful skill plus an eight-agent studio team, grounded in the real docs for GSAP, Lenis, Motion (Framer Motion), Anime.js, and ZProximity, and in the source of 14 awwwards-style projects. Built to produce hand-crafted, anti-generic motion, not slop.

By brian (Ade Febrian). GitHub: https://github.com/Adefebrian. Instagram: https://www.instagram.com/artificalbrian/

## Install in Claude Code

```bash
claude plugin marketplace add Adefebrian/AntislopUI
claude plugin install antislopui@antislopui
```

Or from inside an interactive session:

```text
/plugin marketplace add Adefebrian/AntislopUI
/plugin install antislopui@antislopui
```

## Install via npm / npx

```bash
# copy the plugin into the current folder
npx antislopui install

# or print the bundled plugin path
npx antislopui path
```

A marketplace can also reference the published npm package directly:

```json
{
  "name": "antislopui",
  "source": { "source": "npm", "package": "antislopui" }
}
```

## Use in Cowork

Download the packaged plugin and add it from the plugin card (Save plugin). The skill triggers on any request to build an animated, immersive, or awwwards-style site.

## What is inside

One skill, `antislopui`, with a lean orchestrator and 16 grounded references:

- setup, smooth-scroll, scroll-animation, motion-react, gsap-plugins, anime, text-effects, cursor-magnetic, zproximity, micro-interactions, page-transitions-preloader, component-libraries, effects-catalog, patterns-recipes, design-principles, agent-team.

Eight specialist agents (a studio team that builds and reviews in parallel):

- `antislopui-creative-director` plans the build and art direction.
- `antislopui-frontend-architect` scaffolds Next.js + Tailwind and the Lenis + GSAP smooth-scroll foundation.
- `antislopui-animation-specialist` GSAP and Anime.js time-based animation and text reveals.
- `antislopui-motion-specialist` Motion (Framer Motion) declarative React motion.
- `antislopui-parallax-specialist` Lenis, ScrollTrigger, pinning, horizontal scroll, scroll-driven video, depth.
- `antislopui-interaction-specialist` custom cursor, magnetic, ZProximity, micro-interactions.
- `antislopui-uiux-designer` design system and anti-slop critique.
- `antislopui-qa-reviewer` the ship gate: verifies every API is real, audits performance and accessibility.

## Usage

After install, just describe what you want: "build an immersive agency landing page with smooth scroll, a custom cursor, and a horizontal gallery," or "add a mask-line hero reveal and a scroll-driven video." AntiSlopUI plans, delegates to the agent team, and verifies, grounded in verified patterns with zero invented APIs.

## Validate locally

```bash
claude plugin validate .                      # validates marketplace.json
claude plugin validate ./plugins/antislopui   # validates the plugin and its frontmatter
```

## Credits

AntiSlopUI by brian (Ade Febrian). GitHub https://github.com/Adefebrian, Instagram https://www.instagram.com/artificalbrian/. Built from primary documentation and real awwwards source for zero-hallucination accuracy.

## License

MIT. See [LICENSE](./LICENSE).
