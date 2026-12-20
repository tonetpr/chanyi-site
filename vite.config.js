import vue from "@vitejs/plugin-vue";
import md from "unplugin-vue-markdown/vite";
import { VitePWA } from "vite-plugin-pwa";
export default {
  base: "/",
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    md(),
    VitePWA({
      registerType: "autoUpdate",
      manifestFilename: "manifest.json",
      manifest: {
        name: "禅弈 · 单人游艺馆",
        short_name: "禅弈",
        theme_color: "#F4EFE6",
        background_color: "#F4EFE6",
        icons: [192, 512].map((n) => ({
          src: "/" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
        })),
      },
      workbox: {
        navigateFallback: null,
        globPatterns: ["**/*.{js,css,html,png,webp,svg,json}"],
      },
    }),
  ],
  ssgOptions: { formatting: "minify" },
};
