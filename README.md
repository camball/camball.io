# camball.io

[`camball.io`](https://camball.io) — My personal website :)

Supports...

- My engineering blog ([`blog.camball.io`](https://blog.camball.io))
- A showcase of my guitar-playing endeavours ([`archive.camball.io`](https://archive.camball.io))
- ...more to follow soon

## 📚 Tech Stack & Credits

- [Svelte/SvelteKit](https://svelte.dev) and [Vite](https://vitejs.dev)
- [shadcn-svelte](https://www.shadcn-svelte.com) Components, modified as needed
- [Lucide](https://lucide.dev) Icons
- [TailwindCSS](https://tailwindcss.com) for Styling
- Blog
  - [mdsvex](https://mdsvex.pngwn.io) for markdown rendering
  - [Tailwind Typography](https://github.com/tailwindlabs/tailwindcss-typography) for content styling
  - [prism-themes](https://github.com/prismjs/prism-themes) for syntax highlighting
- Deployed on [Vercel](https://vercel.com/home)
- Registered the `camball.io` domain with [Cloudflare Registrar](https://www.cloudflare.com/en-gb/products/registrar/)

There's currently no back end for this project.

## 🗓️ Roadmap

See the [`camball.io` GitHub Project](https://github.com/users/camball/projects/1) for planned features and what's currently in-progress.

## Installation and Running

```sh
# Install
pnpm i

# Run the main site (`camball.io`)
pnpm dev:main

# Run the blog (`blog.camball.io`)
pnpm dev:blog
```

## Markdown Transformation

While I write blog articles in [OFM](https://obsidian.md/help/obsidian-flavored-markdown) (basically GFM), the blog's MDsveX [parser](https://github.com/pngwn/MDsveX/tree/main/packages/parse) requires [PFM](https://github.com/pngwn/MDsveX/blob/main/PFM.md). MDsveX exports a [migration package](https://github.com/pngwn/MDsveX/tree/main/packages/migrate) that is used in a transformation script that will be used once on incoming markdown (exactly once; it's not idempotent). The script prints any warnings to stdout.

```sh
pnpm --filter @camball/blog migrate-markdown <file_1.mdx file_2.mdx ...>
```
