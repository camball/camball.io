<script lang="ts">
    interface Props {
        children?: import("svelte").Snippet;
    }

    let { children }: Props = $props();
</script>

<section class="footnotes" role="doc-endnotes" aria-label="Footnotes">
    <hr />
    {@render children?.()}
</section>
