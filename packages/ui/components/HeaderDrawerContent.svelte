<script lang="ts">
    import { Socials, ThemeToggle } from "@camball/ui/components";
    import { Drawer } from "@camball/ui/components/ui";
    import { ArrowUp } from "@lucide/svelte";

    import { siteLinksEntries } from "../shared/site-links";
</script>

<Drawer.Content class="flex flex-col items-end gap-5 p-6 font-sans">
    <Socials imageSize="30px" class="space-x-4" />
    <ThemeToggle class="my-1 flex items-center space-x-4 font-mono text-sm" />
    {#each siteLinksEntries() as [title, link] (link)}
        <p class="pr-1 text-xl font-semibold">
            <a href={link}>{title}</a>
        </p>
    {/each}
    <Drawer.Close><ArrowUp size="28px" /></Drawer.Close>
</Drawer.Content>
