import type { TocHeading } from "@mdsvex/plugin-toc";

export type TocItem = {
    href: string;
    label: string;
    level: number;
};

/** Maps MDsveX heading data into the mobile table of contents. */
export function tocItemsFromHeadings(headings: readonly TocHeading[]): TocItem[] {
    return headings.map((heading) => ({
        href: `#${heading.id}`,
        label: heading.text,
        level: heading.depth,
    }));
}
