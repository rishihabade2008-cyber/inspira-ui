// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: false },

  modules: ["@nuxtjs/tailwindcss", "@nuxtjs/color-mode", "@vueuse/nuxt"],

  components: [
    { path: "~/components/inspira", pathPrefix: false },
    { path: "~/components/ui", pathPrefix: false },
  ],

  colorMode: {
    preference: "dark",
    fallback: "dark",
    classSuffix: "",
  },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: "Inspira UI — Beautiful websites using Vue & Nuxt.",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Inspira UI is a community-driven collection of elegant, reusable, animated Vue and Nuxt components, inspired by Aceternity UI and Magic UI.",
        },
        { name: "theme-color", content: "#020204" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap",
        },
      ],
    },
  },

  typescript: {
    strict: false,
  },
});
