import type { Metadata } from "next";

export const SITE_NAME = "180%";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const DEFAULT_DESCRIPTION =
    "Платформа, которая соединяет бизнес и IT-специалистов для внедрения ИИ: бриф, готовое решение, эскроу-оплата и приёмка результата.";

type SeoInput = {
    title: string;
    description?: string;
    path?: string;
    image?: string;
    noIndex?: boolean;
};

export function createMetadata({
    title,
    description = DEFAULT_DESCRIPTION,
    path = "/",
    image = "/images/og.jpeg",
    noIndex = false,
}: SeoInput): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "ru_RU",
            siteName: SITE_NAME,
            url: path,
            title: `${title} | ${SITE_NAME}`,
            description,
            images: [{ url: image, width: 2400, height: 1260, alt: title }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | ${SITE_NAME}`,
            description,
            images: [image],
        },
        robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    };
}

// For private pages (profile, orders, auth): not indexed
export const privateMetadata = (title: string, description?: string) =>
    createMetadata({ title, description, noIndex: true });
