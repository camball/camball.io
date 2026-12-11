<script lang="ts">
    import { Tooltip } from "@camball/ui/components/ui";

    interface Props {
        children?: import("svelte").Snippet;
        [key: string]: unknown;
    }

    let { children, ..._metadata }: Props = $props();
</script>

<main class="min-w-0 font-sans sm:basis-3/4">
    <Tooltip.Provider delayDuration={50}>
        <article class="prose prose-article dark:prose-invert w-full max-w-3xl min-w-0 text-pretty">
            {@render children?.()}
        </article>
    </Tooltip.Provider>
</main>
