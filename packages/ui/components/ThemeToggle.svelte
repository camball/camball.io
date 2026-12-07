<script lang="ts">
    import { mode, setMode } from "mode-watcher";

    interface Props {
        class: string;
    }

    let { class: className }: Props = $props();
</script>

<div class={className}>
    <button class="flex items-center space-x-2 leading-none" onclick={() => setMode("light")}>
        <span class="relative -top-px" aria-hidden="true">
            {mode.current === "dark" ? "☐" : "☒"}
        </span>
        <span>LIGHT</span>
    </button>
    <button class="flex items-center space-x-2 leading-none" onclick={() => setMode("dark")}>
        <span class="relative -top-px" aria-hidden="true">
            {mode.current === "light" ? "☐" : "☒"}
        </span>
        <span>DARK</span>
    </button>
</div>
