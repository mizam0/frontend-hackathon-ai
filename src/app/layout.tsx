import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/components/providers/AuthProvider";
import VerifyModal from "@/components/auth/VerifyModal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
    themeColor: "#0a0a0a",
    colorScheme: "dark",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "180% — Платформа для внедрения ИИ",
        template: "%s | 180%",
    },
    description: DEFAULT_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: ["внедрение ИИ", "ИИ для бизнеса", "IT-специалисты", "эскроу", "автоматизация"],
    openGraph: {
        type: "website",
        locale: "ru_RU",
        siteName: SITE_NAME,
        title: "180% — Платформа для внедрения ИИ",
        description: DEFAULT_DESCRIPTION,
        images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "180%" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "180% — Платформа для внедрения ИИ",
        description: DEFAULT_DESCRIPTION,
        images: ["/images/og.png"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <body className="min-h-screen bg-background text-foreground antialiased">
                <AuthProvider>
                    <div className="flex min-h-screen flex-col">
                        <Header />

                        <div className="flex-1">{children}</div>

                        <Footer />
                    </div>
                    <VerifyModal />
                </AuthProvider>
            </body>
        </html>
    );
}
