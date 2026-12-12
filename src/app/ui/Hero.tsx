"use client";

import { ArrowRight, ShieldCheck, Timer, Lightning } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import RoleToggle from "@/app/auth/ui/RoleToggle";
import { useAuth } from "@/components/providers/AuthProvider";
import type { Role } from "@/types/user";

const ease = [0.22, 1, 0.36, 1] as const;

const chips = [
    { icon: Lightning, text: "Решение за 3 минуты" },
    { icon: ShieldCheck, text: "Эскроу-оплата" },
    { icon: Timer, text: "Старт за 1–2 дня" },
];

export default function Hero() {
    const router = useRouter();
    const reduce = useReducedMotion();
    const { user } = useAuth();
    const [role, setRole] = useState<Role>("BUSINESS");
    const [email, setEmail] = useState("");

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const q = new URLSearchParams({ role: role === "BUSINESS" ? "business" : "specialist" });
        if (email.trim()) q.set("email", email.trim());
        router.push(`/auth?${q}`);
    };

    const words = ["Внедрите", "ИИ", "в", "бизнес."];

    return (
        <section className="bg-grid relative overflow-hidden">
            <motion.div
                aria-hidden
                className="pointer-events-none absolute -top-40 left-1/2 h-175 w-175 -translate-x-1/2 rounded-full bg-accent/10 blur-[160px]"
                animate={reduce ? undefined : { scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 lg:pt-32 lg:pb-36">
                <motion.p
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2"
                >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    Бизнес и IT-специалисты в одном месте
                </motion.p>

                <h1 className="mt-8 max-w-5xl text-5xl leading-[1.02] font-bold tracking-[-0.05em] sm:text-7xl lg:text-8xl">
                    {words.map((w, i) => (
                        <motion.span
                            key={i}
                            className={`mr-[0.25em] inline-block ${w === "ИИ" ? "text-accent" : ""}`}
                            initial={reduce ? false : { opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease }}
                        >
                            {w}
                        </motion.span>
                    ))}
                    <br />
                    <motion.span
                        className="inline-block text-white/35"
                        initial={reduce ? false : { opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.6, ease }}
                    >
                        Без собственного IT-отдела.
                    </motion.span>
                </h1>

                <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="mt-8 max-w-xl text-lg leading-8 text-white/50"
                >
                    Опишите задачу — ИИ предложит 2–3 решения с ценой и сроком. Мы найдём проверенного исполнителя, а
                    деньги останутся на эскроу, пока вы не примете работу.
                </motion.p>

                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1.0, ease }}
                    className="mt-10 max-w-xl"
                >
                    {user ? (
                        <Link href="/profile" className="btn px-8 py-4 text-base">
                            Перейти в кабинет <ArrowRight size={20} weight="bold" />
                        </Link>
                    ) : (
                        <form onSubmit={submit} className="card space-y-3 p-4 shadow-2xl shadow-black/40 sm:p-5">
                            <RoleToggle value={role} onChange={setRole} />
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <input
                                    className="field"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="Ваша почта"
                                    aria-label="Ваша почта"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <button className="btn shrink-0">
                                    {role === "BUSINESS" ? "Описать задачу" : "Найти заказы"}
                                    <ArrowRight size={18} weight="bold" />
                                </button>
                            </div>
                        </form>
                    )}
                </motion.div>

                <motion.ul
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.3 }}
                    className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/45"
                >
                    {chips.map(({ icon: Icon, text }) => (
                        <li key={text} className="flex items-center gap-2">
                            <Icon size={18} className="text-accent" weight="duotone" />
                            {text}
                        </li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
}
