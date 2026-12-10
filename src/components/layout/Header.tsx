"use client";

import { api } from "@/lib/api";
import { User } from "@/types/user";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";

const navigation = [
    { label: "О проекте", href: "/#about" },
    { label: "Возможности", href: "/#features" },
    { label: "Как это работает", href: "/#how" },
    { label: "О нас", href: "/about" },
];

export default function Header() {
    const [user, setUser] = useState<User>();

    useEffect(() => {
        api<User>("/users/me")
            .then(setUser)
            .catch(() => setUser(undefined));
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-white/8 bg-background/85 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                {/* Logo */}
                <Link href="/" className="flex shrink-0 items-center gap-3">
                    <div className="flex items-center justify-center rounded-xl bg-accent text-xl font-bold text-black shadow-[0_0_25px_#9EFF0025]">
                        <Image src="/images/logo.png" alt="Логотип 180%" width={110} height={30} />
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="hidden items-center gap-8 text-sm text-white/55 md:flex">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="transition hover:text-white"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Auth */}
                <div className="flex items-center gap-3">
                    {user ? (
                        <Link
                            href="/profile"
                            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                            <span className="max-w-32 truncate">{user.name}</span>
                            <span className="text-white/40">→</span>
                        </Link>
                    ) : (
                        <>
                            <Link
                                href="/auth"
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
                </div>
            </div>
        </header>
    );
}
