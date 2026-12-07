<script lang="ts">
    import { HeaderDrawerContent, Socials, ThemeToggle } from "@camball/ui/components";
    import { Drawer, Separator } from "@camball/ui/components/ui";
    import { buttonVariants } from "@camball/ui/components/ui/button";
    import { Menu } from "@lucide/svelte";
    import { mode } from "mode-watcher";
    import { cn } from "tailwind-variants";

    import logoDark from "../assets/cb_logo_dark.svg";
    import logoLight from "../assets/cb_logo_light.svg";
    import { siteLinksEntries } from "../shared/site-links";
</script>

<Drawer.Root direction="top">
    <Drawer.Trigger
        type="button"
        class={cn(
            buttonVariants({ variant: "ghost" }),
            "fixed top-9 right-8 z-50 h-fit border p-1.5 backdrop-blur-xs sm:hidden",
        )}
    >
        <Menu color="#000" size="28" strokeWidth="2.5" class="m-1" />
    </Drawer.Trigger>
    <HeaderDrawerContent />
</Drawer.Root>
<div
    class="bg-opacity-80 dark:bg-opacity-80 fixed bottom-6 z-50 mx-4 hidden w-[calc(100vw-2rem)] rounded-2xl bg-white px-7 py-2 font-sans backdrop-blur-[3px] sm:flex sm:items-center sm:justify-between dark:bg-neutral-800"
>
    <div
        class="flex items-center space-x-6 *:transition-all *:ease-in-out *:hover:transition-all *:hover:ease-in-out *:hover:text-shadow-6xl"
    >
        {#if mode.current === "dark"}
            <img src={logoLight} alt="Logo Light" class="h-10" />
        {:else}
            <img src={logoDark} alt="Logo Dark" class="h-10" />
        {/if}
        {#each siteLinksEntries() as [title, link] (link)}
            <p class="text-xl font-semibold">
                <a href={link}>{title}</a>
            </p>
        {/each}
    </div>
    <div class="flex items-center space-x-3">
        <ThemeToggle class="flex flex-col items-start space-y-0.5 font-mono text-xs" />
        <Separator orientation="vertical" decorative class="h-6.5! w-0.25! dark:bg-neutral-500" />
        <Socials imageSize="25px" class="space-x-3" />
    </div>
</div>
