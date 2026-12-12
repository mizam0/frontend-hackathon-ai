"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
    { label: "Как это работает", href: "/#how" },
    { label: "Кейсы", href: "/portfolio" },
    { label: "Документы", href: "/info" },
    { label: "О нас", href: "/about" },
    { label: "Профиль", href: "/profile" },
];

export default function Footer() {
    const pathname = usePathname();
    if (pathname.startsWith("/brief")) return null;

    return (
        <footer className="relative z-10 border-t border-white/8 bg-background px-6 py-10">
            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
                <div>
                    <Link href="/">
                        <Image src="/images/logo.png" alt="Логотип 180%" width={110} height={30} />
                    </Link>
                    <p className="mt-2 text-xs text-white/30">Пространство для идей и технологий.</p>
                </div>

                <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/40">
                    {navigation.map((item) => (
                        <Link key={item.href} href={item.href} className="transition hover:text-white">
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <p className="text-xs text-white/25">© {new Date().getFullYear()} 180%</p>
            </div>
        </footer>
    );
}
