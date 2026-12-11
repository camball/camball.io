import { createRequire } from "node:module";

import type { Highlighter } from "mdsvex/highlight";
import Prism from "prismjs";

const require = createRequire(import.meta.url);
(globalThis as typeof globalThis & { Prism: typeof Prism }).Prism = Prism;

// `name` is the Prism language id (require path: prismjs/components/prism-${name}.js).
// Official ids for the prismjs package we use (v1): https://github.com/PrismJS/prism/blob/master/components.json
// (keys under `languages`; aliases like `py` are registered when the component loads).
for (const name of [
    "json",
    "python",
    "bash",
    "shell-session",
    "yaml",
    "toml",
    "lua",
    "hcl",
    "log",
    "rest",
    "diff",
    "typescript",
] as const) {
    require(`prismjs/components/prism-${name}.js`);
}

export const prismHighlight: Highlighter = (code, { lang, inline }) => {
    if (inline) return null;

    const display = lang || "text";
    const grammar = Prism.languages[display] ?? Prism.languages.plaintext;
    const html = Prism.highlight(code, grammar, display);

    return `<pre class="language-${display}"><code class="language-${display}">${html}</code></pre>`;
};
