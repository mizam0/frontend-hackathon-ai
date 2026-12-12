"use client";

import { List, SignOut, UserCircle, X } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useAuth } from "@/components/providers/AuthProvider";

const navigation = [
    { label: "Как это работает", href: "/#how" },
    { label: "Кейсы", href: "/portfolio" },
    { label: "Документы", href: "/info" },
    { label: "О нас", href: "/about" },
];

export default function Header() {
    const { user, isLoading, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => setOpen(false), [pathname]);

    const fullscreen = pathname.startsWith("/brief");
    if (fullscreen) return null;

    const onLogout = async () => {
        await logout();
        router.push("/");
    };

    return (
        <header className="sticky top-0 z-50 border-b border-white/8 bg-background/85 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link href="/" className="flex shrink-0 items-center">
                    <Image src="/images/logo.png" alt="Логотип 180%" width={110} height={30} priority />
                </Link>

                <nav className="hidden items-center gap-8 text-sm text-white/55 md:flex">
                    {navigation.map((item) => (
                        <Link key={item.href} href={item.href} className="transition hover:text-white">
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    {isLoading ? (
                        <div className="h-10 w-24" />
                    ) : user ? (
                        <>
                            <Link
                                href="/profile"
                                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium transition hover:bg-white/10"
                            >
                                <UserCircle size={20} className="text-accent" />
                                <span className="max-w-32 truncate">{user.name || user.email}</span>
                            </Link>
                            <button
                                onClick={onLogout}
                                aria-label="Выйти"
                                className="hidden rounded-xl border border-white/10 p-2.5 text-white/50 transition hover:text-white sm:block"
                            >
                                <SignOut size={18} />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/auth?mode=login"
                                className="hidden px-4 py-2.5 text-sm text-white/70 transition hover:text-white sm:block"
                            >
                                Войти
                            </Link>
                            <Link
                                href="/auth"
                                className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-accent-hover"
                            >
                                Начать
                            </Link>
                        </>
                    )}

                    <button
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Меню"
                        className="rounded-xl border border-white/10 p-2.5 md:hidden"
                    >
                        {open ? <X size={18} /> : <List size={18} />}
                    </button>
                </div>
            </div>

            {open && (
                <nav className="flex flex-col gap-1 border-t border-white/8 px-6 py-3 md:hidden">
                    {navigation.map((item) => (
                        <Link key={item.href} href={item.href} className="py-2.5 text-white/70">
                            {item.label}
                        </Link>
                    ))}
                </nav>
            )}
        </header>
    );
}
