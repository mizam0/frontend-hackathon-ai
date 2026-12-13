import type { MetadataRoute } from "next";

import { documents } from "@/data/documents";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["", "/reviews", "/portfolio", "/info", "/about"].map((p) => ({
        url: `${SITE_URL}${p}`,
        changeFrequency: "monthly" as const,
        priority: p === "" ? 1 : 0.7,
    }));

    const docs = documents.map((d) => ({
        url: `${SITE_URL}/info/${d.slug}`,
        lastModified: d.updated,
        changeFrequency: "yearly" as const,
        priority: 0.4,
    }));

    return [...pages, ...docs];
}
