import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

/** Normalises a host or URL to "https://host" (no trailing slash), or "" when unset/invalid. */
function normaliseSiteUrl(raw: string | undefined): string {
  if (!raw) return "";
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    return "";
  }
}

/** Reads `music.src` from src/data/site.ts so the build knows whether the audio file was supplied. */
function musicPresent(): boolean {
  if (process.env.MUSIC_FORCE_PRESENT === "1") return true; // test-only override
  try {
    const site = readFileSync(`${root}src/data/site.ts`, "utf8");
    const src = /music:\s*{[^}]*?src:\s*"([^"]+)"/s.exec(site)?.[1];
    return src ? existsSync(`${root}public${src}`) : false;
  } catch {
    return false;
  }
}

/**
 * Adds canonical / og:url / og:image / JSON-LD only when the real site URL is known, so no
 * placeholder or guessed address is ever published. Set VITE_SITE_URL (custom domain), or on Vercel
 * the production domain is picked up automatically from VERCEL_PROJECT_PRODUCTION_URL.
 */
function siteMeta(siteUrl: string): Plugin {
  return {
    name: "site-meta",
    transformIndexHtml() {
      if (!siteUrl) return [];
      const person = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Srijeeta Dutta",
        url: `${siteUrl}/`,
        description:
          "Computer Science undergraduate specialising in AI and Machine Learning, building applications with Generative AI, RAG and full-stack development.",
        sameAs: ["https://www.linkedin.com/in/srijeeta-dutta-a06b36318/", "https://github.com/Srijeeta977"],
        knowsAbout: ["Generative AI", "Machine Learning", "Retrieval-Augmented Generation", "Full-Stack Development", "Cyber Security"],
      };
      return [
        { tag: "link", attrs: { rel: "canonical", href: `${siteUrl}/` }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:url", content: `${siteUrl}/` }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:image", content: `${siteUrl}/og-image.png` }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" }, injectTo: "head" },
        {
          tag: "meta",
          attrs: { property: "og:image:alt", content: "Srijeeta Dutta, AI/ML and Generative AI Developer" },
          injectTo: "head",
        },
        { tag: "meta", attrs: { name: "twitter:image", content: `${siteUrl}/og-image.png` }, injectTo: "head" },
        { tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(person), injectTo: "head" },
      ];
    },
  };
}

/** Preloads the two fonts used above the fold (their hashed file names are only known at build time). */
function preloadFonts(): Plugin {
  return {
    name: "preload-fonts",
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        if (!ctx.bundle) return [];
        return Object.keys(ctx.bundle)
          .filter((f) => /(manrope|cormorant-garamond)-latin-wght-normal.*\.woff2$/.test(f))
          .map((f) => ({
            tag: "link",
            attrs: { rel: "preload", as: "font", type: "font/woff2", href: `/${f}`, crossorigin: "" },
            injectTo: "head" as const,
          }));
      },
    },
  };
}

export default defineConfig(({ command, mode }) => {
  // Real environment variables (Vercel) win; a local .env file also works.
  const fileEnv = loadEnv(mode, root, "VITE_");
  const siteUrl = normaliseSiteUrl(
    process.env.VITE_SITE_URL || fileEnv.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL,
  );
  return {
    plugins: [react(), tailwindcss(), siteMeta(siteUrl), preloadFonts()],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    define: {
      // Dev always probes (so adding the file works live); production only if the file exists at build time.
      __MUSIC_PRESENT__: JSON.stringify(command === "serve" ? true : musicPresent()),
    },
  };
});
