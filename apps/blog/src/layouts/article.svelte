<script lang="ts">
    import { Tooltip } from "@camball/ui/components/ui";

    import { mountFootnoteTooltips } from "#lib/footnote-tooltip.ts";

    interface Props {
        children?: import("svelte").Snippet;
    }

    let { children }: Props = $props();
</script>

<main class="min-w-0 font-sans sm:basis-3/4">
    <Tooltip.Provider delayDuration={50}>
        <article
            class="prose dark:prose-invert w-full max-w-3xl min-w-0 text-pretty"
            {@attach mountFootnoteTooltips()}
        >
            {@render children?.()}
        </article>
    </Tooltip.Provider>
</main>
