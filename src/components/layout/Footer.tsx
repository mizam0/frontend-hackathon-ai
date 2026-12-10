import Link from "next/link";
import Image from "next/image";

const navigation = [
    { label: "О проекте", href: "/#about" },
    { label: "Возможности", href: "/#features" },
    { label: "Как это работает", href: "/#how" },
];

export default function Footer() {
    return (
        <footer className="relative z-10 border-t border-white/8 bg-background px-6 py-10">
            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
                {/* Brand */}
                <div>
                    <Link href="/" className="text-lg font-bold tracking-tight text-white">
                        <Image src="/images/logo.png" alt="Логотип 180%" width={110} height={30} />
                    </Link>

                    <p className="mt-2 text-xs text-white/30">
                        Пространство для идей и технологий.
                    </p>
                </div>

                {/* Navigation */}
                <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/40">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="transition hover:text-white"
                        >
                            {item.label}
                        </Link>
                    ))}

                    <Link href="/profile" className="transition hover:text-white">
                        Профиль
                    </Link>
                </nav>

                {/* Copyright */}
                <p className="text-xs text-white/25">© {new Date().getFullYear()} 180%</p>
            </div>
        </footer>
    );
}
