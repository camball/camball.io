<script lang="ts">
    import mediumZoom, { type ZoomOptions } from "medium-zoom";
    import type { HTMLImgAttributes } from "svelte/elements";

    const zoomOptions = {
        margin: 32,
        background: "var(--image-zoom-background)",
    } satisfies ZoomOptions;

    let image: HTMLImgAttributes = $props();

    function zoomable(element: HTMLImageElement) {
        const zoom = mediumZoom(element, zoomOptions);
        return () => zoom.detach();
    }
</script>

<img {...image} {@attach zoomable} />
