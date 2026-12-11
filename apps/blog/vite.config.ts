import { anchors } from "@mdsvex/plugin-anchors";
import { callouts } from "@mdsvex/plugin-callouts";
import { toc } from "@mdsvex/plugin-toc";
import adapter from "@sveltejs/adapter-vercel";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";

import { faviconPlugin } from "../../packages/ui/sync-favicons-plugin.js";
import { prismHighlight } from "./prism-highlight.ts";

export default defineConfig({
    plugins: [
        faviconPlugin(),
        mdsvex({
            extensions: [".mdx"],
            templates: { default: "./src/layouts/article.svelte" },
            heading_ids: true,
            smart_punctuation: true,
            components: ["./src/lib/mdsvex-components.ts"],
            highlight: prismHighlight,
            plugins: [
                anchors({ position: "append", attrs: { class: "icon-link" } }),
                callouts(),
                toc({ min_depth: 2, max_depth: 4 }),
            ],
        }),
        sveltekit({
            preprocess: [vitePreprocess()],
            adapter: adapter(),
        }),
        tailwindcss(),
    ],
    server: { fs: { allow: ["content", "../.."] } },
});
