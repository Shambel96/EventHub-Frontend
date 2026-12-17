export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  srcDir: "src/",
  css: ["~/assets/css/tailwind.css"],
  modules: ["@pinia/nuxt"],
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
      autoprefixer: {},
    },
  },
  routeRules: {
    '/terms-policy': { redirect: { to: '/privacy-policy', statusCode: 301 } },
    '/admin': { ssr: false },
    '/admin/**': { ssr: false },
    '/owner': { ssr: false },
    '/owner/profile': { ssr: false },
    '/owner/events': { ssr: false },
    '/dashboard': { ssr: false },
    '/profile': { ssr: false },
  },
  runtimeConfig: {
    public: {
      apiBaseURL: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:5000',
      supportEmail: '',
    }
  }
});
