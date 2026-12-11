import type { TocHeading } from "@mdsvex/plugin-toc";
import type { Component } from "svelte";

export default interface MdxSvelteComponent {
    default: Component;
    metadata: {
        title: string;
        tags: Array<string>;
        description: string;
        author: string;
        created: string;
        modified: string;
    };
    plugin_data?: {
        toc?: {
            headings: TocHeading[];
        };
    };
}
