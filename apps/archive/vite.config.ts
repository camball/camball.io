import adapter from "@sveltejs/adapter-vercel";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

import { faviconPlugin } from "../../packages/ui/sync-favicons-plugin.js";

export default defineConfig({
    plugins: [
        faviconPlugin(),
        sveltekit({ preprocess: [vitePreprocess()], adapter: adapter() }),
        tailwindcss(),
    ],
    server: { fs: { allow: ["content", "../.."] } },
});
