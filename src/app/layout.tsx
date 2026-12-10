import type { Metadata } from "next";
import { AuthProvider } from "@/components/providers/AuthProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("http://localhost:3000"),
    title: {
        default: "180% — Платформа для внедрения ИИ",
        template: "%s | 180%",
    },
    description:
        "Платформа, объединяющая бизнес и специалистов по внедрению искусственного интеллекта. Находите возможности, создавайте решения и развивайте проекты.",
    applicationName: "180%",
    openGraph: {
        type: "website",
        locale: "ru_RU",
        siteName: "180%",
        title: "180% — Платформа для внедрения ИИ",
        description:
            "Объединяем бизнес и специалистов для создания и внедрения решений на основе искусственного интеллекта.",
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
                </AuthProvider>
            </body>
        </html>
    );
}
