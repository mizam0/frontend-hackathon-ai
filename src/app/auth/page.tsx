"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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

export default function Auth() {
    const router = useRouter();
    const reduceMotion = useReducedMotion();

    const [isRegister, setRegister] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        let active = true;

        api<User>("/users/me")
            .then((user) => {
                if (active && user?.email) {
                    router.replace("/profile");
                }
            })
            .catch(() => {
                // Пользователь не авторизован.
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [router]);

    function switchMode() {
        setRegister((previous) => !previous);
        setError("");
        setShowPassword(false);
    }

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (submitting) return;

        setError("");
        setSubmitting(true);

        const data = Object.fromEntries(new FormData(e.currentTarget));

        try {
            await api(`/auth/${isRegister ? "register" : "login"}`, "POST", data);

            window.location.assign("/profile");
        } catch (err) {
            setError((err as Error).message || "Не удалось выполнить запрос. Попробуйте ещё раз.");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <main className="flex flex-1 items-center justify-center bg-background px-6">
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/10 border-t-accent" />
            </main>
        );
    }

    return (
        <main className="relative isolate flex flex-1 items-center overflow-hidden bg-background px-6 py-16 text-foreground sm:py-24">
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-60 top-0 h-[600] w-[600] rounded-full bg-accent/5 blur-[150px]" />

                <div className="absolute -right-60 bottom-0 h-[600] w-[600] rounded-full bg-accent/5 blur-[150px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "80px 80px",
                    }}
                />
            </div>

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1fr_480px]">
                {/* Left side */}
                <motion.div
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                    variants={reveal}
                    className="hidden lg:block"
                >
                    <Link href="/" className="inline-flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-2xl font-bold text-black shadow-[0_0_30px_#9EFF0025]">
                            К
                        </div>

                        <span className="text-xl font-semibold tracking-tight">180%</span>
                    </Link>

                    <div className="mt-24">
                        <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
                            YOUR NEXT STEP / 01
                        </p>

                        <h1 className="mt-7 max-w-xl text-6xl leading-[1.08] font-semibold tracking-tighter xl:text-7xl">
                            Пространство
                            <br />
                            для новых
                            <br />
                            <span className="text-accent">возможностей.</span>
                        </h1>

                        <p className="mt-8 max-w-lg text-lg leading-8 text-white/40">
                            Объединяем бизнес и специалистов по внедрению искусственного интеллекта.
                            Находите возможности, создавайте решения и развивайтесь вместе.
                        </p>
                    </div>

                    {/* Advantages */}
                    <div className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
                        {[
                            { icon: "◈", title: "Бизнес", subtitle: "Реальные задачи" },
                            { icon: "⌘", title: "Технологии", subtitle: "Умные решения" },
                            { icon: "↗", title: "Развитие", subtitle: "Новые возможности" },
                        ].map((item) => (
                            <div key={item.title}>
                                <span className="text-2xl text-accent">{item.icon}</span>
                                <p className="mt-4 text-sm font-semibold">{item.title}</p>
                                <p className="mt-1 text-xs text-white/35">{item.subtitle}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Auth card */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="w-full"
                >
                    <div className="rounded-3xl border border-white/10 bg-[#111111]/95 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-9">
                        {/* Card header */}
                        <div className="mb-9 flex items-center justify-between">
                            <Link href="/" className="flex items-center gap-3 lg:hidden">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-xl font-bold text-black">
                                    К
                                </div>

                                <span className="font-semibold">180%</span>
                            </Link>

                            <div className="hidden lg:block">
                                <p className="text-xs tracking-[0.2em] text-white/30">
                                    ACCOUNT / ACCESS
                                </p>
                            </div>

                            <div className="flex items-center gap-2 rounded-full border border-white/8 bg-white/3 px-3 py-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                <span className="text-[10px] font-medium tracking-wider text-white/50">
                                    SECURE ACCESS
                                </span>
                            </div>
                        </div>

                        {/* Title */}
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={isRegister ? "register-title" : "login-title"}
                                initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                                transition={{ duration: 0.2 }}
                            >
                                <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                                    {isRegister ? "GET STARTED" : "WELCOME BACK"}
                                </p>

                                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                                    {isRegister ? "Создать аккаунт" : "С возвращением."}
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-white/40">
                                    {isRegister
                                        ? "Присоединяйтесь к пространству новых возможностей."
                                        : "Войдите в аккаунт, чтобы продолжить работу."}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Form */}
                        <form
                            key={isRegister ? "register-form" : "login-form"}
                            onSubmit={submit}
                            className="mt-9 space-y-5"
                        >
                            {isRegister && (
                                <>
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="mb-2 block text-sm font-medium text-white/70"
                                        >
                                            Ваше имя
                                        </label>

                                        <input
                                            id="name"
                                            className="field"
                                            name="name"
                                            placeholder="Как к вам обращаться?"
                                            autoComplete="name"
                                            maxLength={100}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="role"
                                            className="mb-2 block text-sm font-medium text-white/70"
                                        >
                                            Тип аккаунта
                                        </label>

                                        <select
                                            id="role"
                                            className="field cursor-pointer"
                                            name="role"
                                            defaultValue="business"
                                        >
                                            <option value="business">Я представляю бизнес</option>

                                            <option value="specialist">Я ИИ-специалист</option>
                                        </select>
                                    </div>
                                </>
                            )}

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium text-white/70"
                                >
                                    Электронная почта
                                </label>

                                <input
                                    id="email"
                                    className="field"
                                    name="email"
                                    type="email"
                                    placeholder="example@email.com"
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div>
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <label
                                        htmlFor="password"
                                        className="text-sm font-medium text-white/70"
                                    >
                                        Пароль
                                    </label>

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((value) => !value)}
                                        className="cursor-pointer text-xs text-white/35 transition hover:text-accent"
                                    >
                                        {showPassword ? "Скрыть" : "Показать"}
                                    </button>
                                </div>

                                <input
                                    id="password"
                                    className="field"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder={
                                        isRegister ? "Минимум 8 символов" : "Введите пароль"
                                    }
                                    autoComplete={isRegister ? "new-password" : "current-password"}
                                    minLength={8}
                                    required
                                />
                            </div>

                            {/* Error */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div
                                            role="alert"
                                            className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-400"
                                        >
                                            <span className="mr-2">!</span>
                                            {error}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={submitting}
                                className="cursor-pointer group flex w-full items-center justify-center gap-3 rounded-xl bg-accent px-6 py-4 font-semibold text-black transition duration-300 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? (
                                    <>
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                                        Подождите...
                                    </>
                                ) : (
                                    <>
                                        {isRegister ? "Создать аккаунт" : "Войти в аккаунт"}

                                        <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                                            →
                                        </span>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Switch mode */}
                        <div className="mt-8 border-t border-white/8 pt-7 text-center">
                            <p className="text-sm text-white/40">
                                {isRegister ? "Уже есть аккаунт?" : "Ещё нет аккаунта?"}
                            </p>

                            <button
                                type="button"
                                onClick={switchMode}
                                className="mt-2 cursor-pointer text-sm font-semibold text-accent transition hover:text-accent-hover"
                            >
                                {isRegister ? "Войти в аккаунт" : "Создать аккаунт"}
                                <span className="ml-2">→</span>
                            </button>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 px-2">
                        <Link
                            href="/"
                            className="text-xs text-white/30 transition hover:text-accent"
                        >
                            ← На главную
                        </Link>

                        <p className="text-xs text-white/25">
                            180% © {new Date().getFullYear()}
                        </p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
