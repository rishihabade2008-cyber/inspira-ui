# Inspira UI — Marketing Website

Beautiful websites using Vue & Nuxt. A fully animated, production-ready Nuxt 3 marketing site
for Inspira UI — a community-driven collection of elegant, reusable, animated Vue/Nuxt
components inspired by Aceternity UI and Magic UI.

## Stack

- Nuxt 3 + Vue 3 + TypeScript
- Tailwind CSS (`@nuxtjs/tailwindcss`)
- `@nuxtjs/color-mode`, `@vueuse/nuxt`
- `lucide-vue-next` icons
- Pure CSS/Vue animations (no heavy animation libraries) — GPU-friendly transforms,
  `IntersectionObserver`-driven scroll reveals, and `prefers-reduced-motion` support

## Getting started

\`\`\`bash
npm install
npm run dev      # http://localhost:3000
\`\`\`

Build for production:

\`\`\`bash
npm run build
node .output/server/index.mjs
\`\`\`

Or generate a static build:

\`\`\`bash
npm run generate
\`\`\`

## Structure

\`\`\`
components/
  inspira/        # page sections (Navbar, Hero, Features, ComponentShowcase, ...)
  ui/             # reusable animated primitives (AuroraBackground, SpotlightCard, ...)
composables/
  useReveal.ts    # IntersectionObserver-based scroll reveal
pages/
  index.vue
assets/css/
  main.css        # design tokens, glass/gradient utilities
\`\`\`

## Notes

- Components in \`components/inspira\` and \`components/ui\` are auto-imported without a
  path prefix (see \`nuxt.config.ts\`), so \`<Hero />\`, \`<SpotlightCard />\`, etc. work directly.
- All animations respect \`prefers-reduced-motion: reduce\`.
- The interactive component showcase (\`#showcase\`), copy-to-clipboard code panel, docs
  sidebar, and mobile nav are all functional — not static mockups.
