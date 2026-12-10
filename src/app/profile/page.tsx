"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import Link from "next/link";

const reveal: Variants = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

export default function Profile() {
    const [user, setUser] = useState<User>();
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const router = useRouter();
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        api<User>("/users/me")
            .then(setUser)
            .catch(() => {
                router.replace("/auth");
            })
            .finally(() => setLoading(false));
    }, [router]);

    async function save(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("");
        setSaving(true);

        try {
            await api("/users/me", "PATCH", Object.fromEntries(new FormData(e.currentTarget)));

            setStatus("Сохранено");
        } catch (err) {
            setStatus((err as Error).message || "Не удалось сохранить изменения");
        } finally {
            setSaving(false);
        }
    }

    async function logout() {
        setLoggingOut(true);

        try {
            await api("/auth/logout", "POST");
        } finally {
            window.location.assign("/");
        }
    }

    if (loading || !user) {
        return (
            <main className="relative flex-1 bg-background px-6 py-24 text-foreground">
                <div className="mx-auto max-w-5xl">
                    <div className="h-10 w-48 animate-pulse rounded-lg bg-white/5" />
                    <div className="mt-4 h-5 w-72 animate-pulse rounded-lg bg-white/5" />

                    <div className="mt-12 grid gap-6 lg:grid-cols-[300px_1fr]">
                        <div className="h-72 animate-pulse rounded-2xl bg-surface" />
                        <div className="h-96 animate-pulse rounded-2xl bg-surface" />
                    </div>
                </div>
            </main>
        );
    }

    const role = user.role === "business" ? "Представитель бизнеса" : "ИИ-специалист";
    const initial = user.name.trim().charAt(0).toUpperCase() || "?";

    return (
        <main className="relative isolate flex-1 overflow-hidden bg-background px-6 py-16 text-foreground sm:py-24">
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-60 left-1/2 h-[500] w-[500] -translate-x-1/2 rounded-full bg-accent/5 blur-[140px]" />

                <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "80px 80px",
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-5xl">
                {/* Heading */}
                <motion.div
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                    variants={reveal}
                >
                    <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
                        ACCOUNT / SETTINGS
                    </p>

                    <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                        Мой профиль
                    </h1>

                    <p className="mt-4 max-w-xl leading-7 text-white/40">
                        Управляйте информацией своего аккаунта и настройками профиля.
                    </p>
                </motion.div>

                <div className="mt-12 grid items-start gap-6 lg:grid-cols-[300px_1fr]">
                    {/* Sidebar */}
                    <motion.aside
                        initial={reduceMotion ? false : "hidden"}
                        animate="visible"
                        variants={reveal}
                        transition={{ delay: reduceMotion ? 0 : 0.1 }}
                        className="overflow-hidden rounded-2xl border border-white/8 bg-surface"
                    >
                        <div className="relative h-24 bg-linear-to-br from-accent/15 via-accent/5 to-transparent">
                            <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
                        </div>

                        <div className="relative px-6 pb-6">
                            <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-surface bg-accent text-4xl font-bold text-black shadow-[0_0_30px_#9EFF0020]">
                                {initial}
                            </div>

                            <h2 className="mt-5 text-xl font-semibold">{user.name}</h2>

                            <p className="mt-1 break-all text-sm text-white/40">{user.email}</p>

                            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-3 py-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                <span className="text-xs font-medium text-accent">{role}</span>
                            </div>

                            <div className="my-6 h-px bg-white/8" />

                            <p className="text-xs font-medium tracking-widest text-white/30 uppercase">
                                Аккаунт
                            </p>

                            <div className="mt-4 flex items-center justify-between text-sm">
                                <span className="text-white/45">Статус</span>
                                <span className="text-accent">Активен</span>
                            </div>

                            <div className="mt-4 flex items-center justify-between text-sm">
                                <span className="text-white/45">Тип</span>
                                <span className="text-white/75">
                                    {user.role === "business" ? "Бизнес" : "Специалист"}
                                </span>
                            </div>
                        </div>
                    </motion.aside>

                    {/* Main content */}
                    <motion.div
                        initial={reduceMotion ? false : "hidden"}
                        animate="visible"
                        variants={reveal}
                        transition={{ delay: reduceMotion ? 0 : 0.2 }}
                        className="space-y-6"
                    >
                        {/* Profile form */}
                        <section className="rounded-2xl border border-white/8 bg-surface p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                                        PERSONAL INFORMATION
                                    </p>

                                    <h2 className="mt-3 text-xl font-semibold">
                                        Личная информация
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-white/40">
                                        Информация, которая будет отображаться в вашем профиле.
                                    </p>
                                </div>

                                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-xl text-accent sm:flex">
                                    ◈
                                </div>
                            </div>

                            <form onSubmit={save} className="mt-8 space-y-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-medium text-white/75"
                                    >
                                        Имя
                                    </label>

                                    <input
                                        id="name"
                                        className="field"
                                        name="name"
                                        defaultValue={user.name}
                                        placeholder="Ваше имя"
                                        required
                                        maxLength={100}
                                    />

                                    <p className="mt-2 text-xs text-white/30">
                                        Как к вам будут обращаться на платформе.
                                    </p>
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-white/75"
                                    >
                                        Электронная почта
                                    </label>

                                    <input
                                        id="email"
                                        className="field cursor-not-allowed opacity-50"
                                        value={user.email}
                                        disabled
                                    />

                                    <p className="mt-2 text-xs text-white/30">
                                        Адрес электронной почты нельзя изменить здесь.
                                    </p>
                                </div>

                                <div>
                                    <label
                                        htmlFor="about"
                                        className="mb-2 block text-sm font-medium text-white/75"
                                    >
                                        О себе
                                    </label>

                                    <textarea
                                        id="about"
                                        className="field min-h-36 resize-y"
                                        name="about"
                                        defaultValue={user.about ?? ""}
                                        placeholder="Расскажите о себе, своей деятельности и интересах..."
                                        rows={5}
                                        maxLength={1000}
                                    />

                                    <p className="mt-2 text-xs text-white/30">
                                        Расскажите другим участникам немного о себе.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-4 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="text-sm">
                                        {status && (
                                            <p
                                                className={
                                                    status === "Сохранено"
                                                        ? "text-accent"
                                                        : "text-red-400"
                                                }
                                            >
                                                {status === "Сохранено" ? "✓ " : "⚠ "}
                                                {status}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="btn min-w-40"
                                    >
                                        {saving ? "Сохранение..." : "Сохранить изменения"}
                                        {!saving && <span>→</span>}
                                    </button>
                                </div>
                            </form>
                        </section>

                        {/* Account actions */}
                        <section className="rounded-2xl border border-white/8 bg-surface p-6 sm:p-8">
                            <p className="text-xs font-semibold tracking-[0.2em] text-white/30 uppercase">
                                ACCOUNT / ACTIONS
                            </p>

                            <h2 className="mt-3 text-xl font-semibold">Управление аккаунтом</h2>

                            <p className="mt-2 text-sm leading-6 text-white/40">
                                Здесь находятся действия, связанные с вашим аккаунтом.
                            </p>

                            <div className="mt-7 flex flex-col justify-between gap-5 rounded-xl border border-red-400/10 bg-red-400/3 p-5 sm:flex-row sm:items-center">
                                <div>
                                    <p className="font-medium text-white">Выйти из аккаунта</p>

                                    <p className="mt-1 text-sm text-white/35">
                                        Завершить текущий сеанс.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={logout}
                                    disabled={loggingOut}
                                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-400/20 px-5 py-3 text-sm font-medium text-red-400 transition hover:border-red-400/40 hover:bg-red-400/10 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {loggingOut ? "Выход..." : "Выйти"}
                                    <span>↗</span>
                                </button>
                            </div>
                        </section>
                    </motion.div>
                </div>

                {/* Bottom note */}
                <motion.div
                    initial={reduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={reveal}
                    className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6"
                >
                    <p className="text-xs text-white/25">180% / ЛИЧНЫЙ КАБИНЕТ</p>

                    <Link href="/" className="text-xs text-white/40 transition hover:text-accent">
                        ← Вернуться на главную
                    </Link>
                </motion.div>
            </div>
        </main>
    );
}
