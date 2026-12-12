"use client";

import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { authApi } from "@/api/auth";
import { useAuth } from "@/components/providers/AuthProvider";
import Spinner from "@/components/ui/Spinner";
import { errorMessage } from "@/lib/api";
import type { Role } from "@/types/user";

import RoleToggle from "./RoleToggle";

type Mode = "start" | "login" | "code";

const safeNext = (next: string | null) => (next && next.startsWith("/") && !next.startsWith("//") ? next : null);

export default function AuthForm() {
    const router = useRouter();
    const params = useSearchParams();
    const { user, isLoading, reload } = useAuth();

    const [mode, setMode] = useState<Mode>(() => {
        const m = params.get("mode");
        if (m === "login") return "login";
        if (m === "code" && params.get("email")) return "code";
        return "start";
    });
    const toBrief = useRef(false);
    const [role, setRole] = useState<Role>(params.get("role") === "specialist" ? "SPECIALIST" : "BUSINESS");
    const [email, setEmail] = useState(params.get("email") ?? "");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const next = safeNext(params.get("next"));

    useEffect(() => {
        if (!isLoading && user && mode !== "code" && !toBrief.current) router.replace(next ?? "/profile");
    }, [isLoading, user, mode, next, router]);

    const run = async (fn: () => Promise<void>) => {
        setBusy(true);
        setError("");
        try {
            await fn();
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    const start = (e: FormEvent) => {
        e.preventDefault();
        run(async () => {
            const res = await authApi.quickStart(email.trim(), role);
            if (res.needCode) {
                setMode("code");
                return;
            }
            toBrief.current = true;
            await reload();
            router.replace(`/brief/${role === "BUSINESS" ? "business" : "specialist"}`);
        });
    };

    const login = (e: FormEvent) => {
        e.preventDefault();
        run(async () => {
            await authApi.login(email.trim(), password);
            await reload();
            router.replace(next ?? "/profile");
        });
    };

    const verify = (e: FormEvent) => {
        e.preventDefault();
        run(async () => {
            await authApi.verifyCode(email.trim(), code);
            await reload();
            router.replace(next ?? "/profile");
        });
    };

    const resend = () => run(async () => void (await authApi.requestCode(email.trim())));

    if (isLoading || (user && mode !== "code")) return <Spinner full />;

    return (
        <main className="bg-grid relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-16">
            <div className="pointer-events-none absolute -top-40 left-1/2 h-125 w-125 -translate-x-1/2 rounded-full bg-accent/8 blur-[140px]" />

            <div className="card relative w-full max-w-md p-8 shadow-2xl shadow-black/50 sm:p-10">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={mode}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                    >
                        {mode === "start" && (
                            <form onSubmit={start} className="space-y-6">
                                <div>
                                    <p className="eyebrow">Начать</p>
                                    <h1 className="mt-3 text-3xl font-bold tracking-tight">Расскажите, зачем вы здесь</h1>
                                    <p className="mt-3 text-sm text-muted">
                                        Оставьте почту — дальше короткий бриф. Регистрироваться отдельно не нужно.
                                    </p>
                                </div>
                                <RoleToggle value={role} onChange={setRole} />
                                <input
                                    className="field"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="you@company.ru"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                {error && <p className="text-sm text-danger">{error}</p>}
                                <button className="btn w-full" disabled={busy}>
                                    {busy ? "Секунду…" : "Продолжить"} <ArrowRight size={18} weight="bold" />
                                </button>
                                <p className="text-center text-sm text-muted">
                                    Уже есть аккаунт?{" "}
                                    <button
                                        type="button"
                                        className="cursor-pointer text-accent hover:underline"
                                        onClick={() => {
                                            setMode("login");
                                            setError("");
                                        }}
                                    >
                                        Войти
                                    </button>
                                </p>
                            </form>
                        )}

                        {mode === "login" && (
                            <form onSubmit={login} className="space-y-6">
                                <div>
                                    <p className="eyebrow">С возвращением</p>
                                    <h1 className="mt-3 text-3xl font-bold tracking-tight">Вход</h1>
                                </div>
                                <input
                                    className="field"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="Почта"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <input
                                    className="field"
                                    type="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="Пароль"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                {error && <p className="text-sm text-danger">{error}</p>}
                                <button className="btn w-full" disabled={busy}>
                                    {busy ? "Входим…" : "Войти"}
                                </button>
                                <div className="flex justify-between text-sm text-muted">
                                    <button
                                        type="button"
                                        className="cursor-pointer hover:text-white"
                                        onClick={() => {
                                            setMode("start");
                                            setError("");
                                        }}
                                    >
                                        ← Я новый
                                    </button>
                                    <button
                                        type="button"
                                        className="cursor-pointer hover:text-white"
                                        disabled={!email || busy}
                                        onClick={() =>
                                            run(async () => {
                                                await authApi.requestCode(email.trim());
                                                setMode("code");
                                            })
                                        }
                                    >
                                        Войти по коду
                                    </button>
                                </div>
                            </form>
                        )}

                        {mode === "code" && (
                            <form onSubmit={verify} className="space-y-6">
                                <div>
                                    <CheckCircle size={32} weight="duotone" className="text-accent" />
                                    <h1 className="mt-3 text-3xl font-bold tracking-tight">Введите код</h1>
                                    <p className="mt-3 text-sm text-muted">
                                        Мы отправили 6 цифр на <span className="text-white">{email}</span>.
                                    </p>
                                </div>
                                <input
                                    className="field text-center text-2xl tracking-[0.5em]"
                                    inputMode="numeric"
                                    maxLength={6}
                                    autoFocus
                                    placeholder="000000"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                                />
                                {error && <p className="text-sm text-danger">{error}</p>}
                                <button className="btn w-full" disabled={busy || code.length !== 6}>
                                    {busy ? "Проверяем…" : "Подтвердить"}
                                </button>
                                <div className="flex justify-between text-sm text-muted">
                                    <button type="button" className="cursor-pointer hover:text-white" onClick={resend}>
                                        Отправить ещё раз
                                    </button>
                                    <button
                                        type="button"
                                        className="cursor-pointer hover:text-white"
                                        onClick={() => {
                                            setMode("start");
                                            setCode("");
                                            setError("");
                                        }}
                                    >
                                        Другая почта
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </AnimatePresence>

                <Link href="/" className="mt-8 block text-center text-xs text-white/30 transition hover:text-accent">
                    ← На главную
                </Link>
            </div>
        </main>
    );
}
