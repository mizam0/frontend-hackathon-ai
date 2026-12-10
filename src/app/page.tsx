"use client";

import { api } from "@/lib/api";
import { User } from "@/types/user";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useEffect, useState } from "react";

const features = [
    {
        number: "01",
        icon: "◈",
        title: "Единое пространство",
        description: "Все необходимые инструменты, решения и возможности собраны в одном месте.",
    },
    {
        number: "02",
        icon: "⌘",
        title: "Умные технологии",
        description: "Используйте современные технологии для решения реальных бизнес-задач.",
    },
    {
        number: "03",
        icon: "↗",
        title: "Реальные результаты",
        description:
            "Превращайте идеи в работающие решения и двигайтесь от концепции к результату.",
    },
];

const steps = [
    {
        number: "01",
        title: "Определите задачу",
        description: "Найдите проблему или возможность для развития.",
    },
    {
        number: "02",
        title: "Найдите решение",
        description: "Изучите подходящие инструменты и возможности.",
    },
    {
        number: "03",
        title: "Запустите проект",
        description: "Перейдите от идеи к практической реализации.",
    },
];

const reveal: Variants = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Home() {
    const [user, setUser] = useState<User>();
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        api<User>("/users/me")
            .then(setUser)
            .catch(() => {});
    }, []);

    const motionInitial = reduceMotion ? false : "hidden";

    return (
        <main className="relative flex-1 overflow-hidden bg-background text-foreground">
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-80 left-1/2 h-[600] w-[600] -translate-x-1/2 rounded-full bg-accent/5 blur-[160px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "80px 80px",
                    }}
                />
            </div>

            {/* Hero */}
            <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-28 pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:pb-40 lg:pt-36">
                <motion.div initial={motionInitial} animate="visible" variants={reveal}>
                    <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/3 px-4 py-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                        </span>

                        <span className="text-xs font-medium tracking-wide text-white/65">
                            ПРОСТРАНСТВО НОВЫХ ВОЗМОЖНОСТЕЙ
                        </span>
                    </div>

                    <h1 className="max-w-3xl text-5xl leading-[1.05] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl xl:text-8xl">
                        Идеи должны
                        <br />
                        становиться
                        <br />
                        <span className="text-accent">реальностью.</span>
                    </h1>

                    <p className="mt-8 max-w-xl text-base leading-8 text-white/45 sm:text-lg">
                        Платформа, объединяющая бизнес и специалистов по внедрению искусственного
                        интеллекта. Находите возможности, создавайте решения и меняйте подход к
                        работе.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <Link
                            href={user ? "/profile" : "/auth"}
                            className="group inline-flex items-center gap-4 rounded-xl bg-accent px-7 py-4 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-accent-hover"
                        >
                            {user ? "Перейти в профиль" : "Начать работу"}

                            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>

                        <a
                            href="#about"
                            className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-7 py-4 font-medium text-white/70 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
                        >
                            Узнать больше
                        </a>
                    </div>

                    <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-white/35">
                        <span>Бизнес</span>
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        <span>Технологии</span>
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        <span>Люди</span>
                    </div>
                </motion.div>

                {/* Hero visual */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: 30 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <motion.div
                        animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="relative"
                    >
                        <div className="absolute -inset-10 rounded-full bg-accent/5 blur-[100px]" />

                        <div className="relative rounded-3xl border border-white/10 bg-[#111111]/95 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
                            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                                <div>
                                    <p className="text-[10px] font-medium tracking-[0.2em] text-white/30">
                                        WORKSPACE / OVERVIEW
                                    </p>

                                    <p className="mt-2 text-lg font-semibold">Центр возможностей</p>
                                </div>

                                <div className="flex gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-white/20" />
                                    <span className="h-2 w-2 rounded-full bg-white/20" />
                                    <span className="h-2 w-2 rounded-full bg-accent" />
                                </div>
                            </div>

                            <div className="mt-7 grid grid-cols-2 gap-3">
                                <div className="group rounded-2xl border border-white/10 bg-white/3 p-5 transition hover:border-accent/30 hover:bg-accent/5">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-2xl text-accent">
                                        ◈
                                    </div>

                                    <p className="mt-6 font-medium">Идеи</p>

                                    <p className="mt-1 text-xs text-white/35">Новые возможности</p>
                                </div>

                                <div className="group rounded-2xl border border-white/10 bg-white/3 p-5 transition hover:border-accent/30 hover:bg-accent/5">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-2xl text-accent">
                                        ⌘
                                    </div>

                                    <p className="mt-6 font-medium">Технологии</p>

                                    <p className="mt-1 text-xs text-white/35">
                                        Современные инструменты
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 rounded-2xl border border-white/10 bg-white/3 p-5">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Путь к результату</span>

                                    <span className="text-xs text-accent">В процессе</span>
                                </div>

                                <div className="mt-6 flex items-center gap-2">
                                    <div className="h-1.5 flex-1 rounded-full bg-accent" />
                                    <div className="h-1.5 flex-1 rounded-full bg-white/10" />
                                    <div className="h-1.5 flex-1 rounded-full bg-white/10" />
                                </div>

                                <div className="mt-3 flex justify-between text-[10px] text-white/30">
                                    <span>Идея</span>
                                    <span>Разработка</span>
                                    <span>Результат</span>
                                </div>
                            </div>

                            <div className="mt-3 flex items-center gap-4 rounded-2xl border border-white/5 bg-white/2 p-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-xl text-black">
                                    ✳
                                </div>

                                <div>
                                    <p className="text-sm font-medium">Всё начинается с идеи</p>

                                    <p className="mt-1 text-xs text-white/35">
                                        Создавайте будущее уже сегодня
                                    </p>
                                </div>

                                <span className="ml-auto text-accent">↗</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Floating badge */}
                    <motion.div
                        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-3 -top-8 hidden rounded-2xl border border-white/10 bg-[#181818] px-5 py-4 shadow-xl sm:block"
                    >
                        <p className="text-[10px] tracking-widest text-white/35">NEXT STEP</p>

                        <p className="mt-1 font-semibold text-accent">Create something new ↗</p>
                    </motion.div>
                </motion.div>
            </section>

            {/* About */}
            <motion.section
                id="about"
                initial={motionInitial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                className="relative border-y border-white/8 bg-white/2 px-6 py-28"
            >
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-end">
                    <div>
                        <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
                            01 / О проекте
                        </p>

                        <h2 className="mt-6 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                            Технологии должны решать реальные задачи.
                        </h2>
                    </div>

                    <p className="max-w-xl text-base leading-8 text-white/45 lg:justify-self-end">
                        Современный мир меняется быстрее, чем когда-либо. Искусственный интеллект
                        открывает новые возможности, но найти правильный способ его применения
                        бывает непросто. Мы стремимся сделать этот процесс понятнее, доступнее и
                        эффективнее.
                    </p>
                </div>
            </motion.section>

            {/* Features */}
            <section id="features" className="relative mx-auto max-w-7xl px-6 py-28">
                <motion.div
                    initial={motionInitial}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={reveal}
                    className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
                >
                    <div>
                        <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
                            02 / Возможности
                        </p>

                        <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                            Больше возможностей.
                            <br />
                            <span className="text-white/35">Меньше ограничений.</span>
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-white/40">
                        Пространство, в котором идеи, технологии и люди объединяются ради общего
                        результата.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: reduceMotion ? 0 : 0.12,
                            },
                        },
                    }}
                    className="grid gap-4 md:grid-cols-3"
                >
                    {features.map((feature) => (
                        <motion.div
                            key={feature.number}
                            variants={reveal}
                            className="group relative overflow-hidden rounded-2xl border border-white/8 bg-surface p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/30"
                        >
                            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/0 blur-3xl transition duration-500 group-hover:bg-accent/10" />

                            <div className="relative flex items-center justify-between">
                                <span className="text-4xl text-accent">{feature.icon}</span>

                                <span className="font-mono text-xs text-white/20">
                                    {feature.number}
                                </span>
                            </div>

                            <h3 className="relative mt-12 text-xl font-semibold">
                                {feature.title}
                            </h3>

                            <p className="relative mt-4 text-sm leading-7 text-white/40">
                                {feature.description}
                            </p>

                            <div className="relative mt-8 h-px w-full bg-white/8 transition duration-500 group-hover:bg-accent/50" />
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* How it works */}
            <section id="how" className="relative border-y border-white/8 bg-white/2 px-6 py-28">
                <div className="mx-auto max-w-7xl">
                    <motion.div
                        initial={motionInitial}
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={reveal}
                        className="mb-16"
                    >
                        <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
                            03 / Процесс
                        </p>

                        <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                            От идеи до реализации.
                        </h2>
                    </motion.div>

                    <div className="grid gap-10 md:grid-cols-3">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={motionInitial}
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                                variants={reveal}
                                transition={{ delay: reduceMotion ? 0 : index * 0.12 }}
                                className="group border-t border-white/15 pt-7 transition hover:border-accent"
                            >
                                <p className="font-mono text-sm text-accent">/ {step.number}</p>

                                <h3 className="mt-8 text-2xl font-semibold">{step.title}</h3>

                                <p className="mt-4 max-w-xs text-sm leading-7 text-white/40">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative px-6 py-28">
                <motion.div
                    initial={motionInitial}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={reveal}
                    className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-surface px-8 py-20 sm:px-16"
                >
                    <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

                    <div className="relative max-w-3xl">
                        <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
                            04 / Следующий шаг
                        </p>

                        <h2 className="mt-7 text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
                            Большие изменения начинаются с первого шага.
                        </h2>

                        <p className="mt-6 max-w-xl leading-8 text-white/45">
                            Присоединяйтесь к пространству новых возможностей и станьте частью
                            технологических изменений.
                        </p>

                        <Link
                            href={user ? "/profile" : "/auth"}
                            className="group mt-10 inline-flex items-center gap-5 rounded-xl bg-accent px-7 py-4 font-semibold text-black transition hover:-translate-y-1 hover:bg-accent-hover"
                        >
                            {user ? "Мой профиль" : "Присоединиться"}

                            <span className="text-xl transition-transform group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>
                </motion.div>
            </section>
        </main>
    );
}
