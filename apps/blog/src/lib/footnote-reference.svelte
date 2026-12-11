<script lang="ts">
    import { Tooltip } from "@camball/ui/components/ui";

    interface Props {
        children?: import("svelte").Snippet;
        note?: import("svelte").Snippet;
    }

    let { children, note }: Props = $props();
</script>

<Tooltip.Root>
    <Tooltip.Trigger>
        {#snippet child({ props }: { props: Record<string, unknown> })}
            <span {...props} class="inline">
                {@render children?.()}
            </span>
        {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content
        side="top"
        class="footnote-tooltip border bg-background/70 text-foreground shadow-sm backdrop-blur-[3px]"
    >
        <div
            class="footnote-tooltip-body prose prose-sm dark:prose-invert prose-p:my-0 prose-li:my-0 max-w-none"
        >
            {@render note?.()}
        </div>
    </Tooltip.Content>
</Tooltip.Root>
