import { defineParams } from "@sveltejs/kit/params";

const RESERVED = new Set(["rss.xml", "sitemap.xml"]);

export const params = defineParams({
    metapage: (param) => {
        if (RESERVED.has(param)) return;
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(param)) return;
        return param;
    },
});
