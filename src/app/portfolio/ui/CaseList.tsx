"use client";

import { CaretDown, CheckIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { Case } from "@/data/portfolio";

export default function CaseList({ items }: { items: Case[] }) {
    const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

    return (
        <div className="mt-14 space-y-4">
            {items.map((c, i) => (
                <CaseRow
                    key={c.id}
                    item={c}
                    index={i}
                    open={openId === c.id}
                    onToggle={() => setOpenId(openId === c.id ? null : c.id)}
                />
            ))}

            <div className="card mt-10 flex flex-col items-start justify-between gap-5 p-8 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xl font-semibold">Хотите такой же результат?</p>
                    <p className="mt-1 text-sm text-muted">
                        Расскажите о задаче — предложим варианты с ценой и сроками.
                    </p>
                </div>
                <Link href="/auth" className="btn shrink-0">
                    Создать заказ
                </Link>
            </div>
        </div>
    );
}

function CaseRow({
    item: c,
    index,
    open,
    onToggle,
}: {
    item: Case;
    index: number;
    open: boolean;
    onToggle: () => void;
}) {
    const panelId = `case-${c.id}`;

    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.05 }}
            className={`card overflow-hidden transition ${open ? "border-accent/40" : "hover:border-white/25"}`}
        >
            <button
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full cursor-pointer items-center gap-4 p-4 text-left sm:gap-6 sm:p-5"
            >
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-white/5 sm:h-24 sm:w-40">
                    <Image
                        src={c.image}
                        alt={c.title}
                        fill
                        sizes="160px"
                        className="object-cover"
                    />
                    <span className="absolute top-1.5 left-1.5 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] text-white/70 backdrop-blur sm:top-2 sm:left-2">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                <div className="min-w-0 flex-1">
                    <p className="eyebrow">{c.industry}</p>
                    <h2 className="mt-1.5 text-lg font-semibold sm:text-xl">{c.title}</h2>
                    <p className="mt-1 line-clamp-2 text-sm text-muted">{c.summary}</p>
                </div>

                <div className="hidden shrink-0 text-right text-sm md:block">
                    <p className="font-semibold">{c.budget}</p>
                    <p className="mt-1 text-xs text-white/40">{c.term}</p>
                </div>

                <CaretDown
                    size={20}
                    className={`shrink-0 text-white/40 transition ${open ? "rotate-180 text-accent" : ""}`}
                />
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="grid gap-8 border-t border-white/8 p-5 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
                            <div className="space-y-6">
                                <div className="relative aspect-21/9 overflow-hidden rounded-xl bg-white/5">
                                    <Image
                                        src={c.image}
                                        alt={c.title}
                                        fill
                                        sizes="(min-width: 1024px) 640px, 100vw"
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                                </div>
                                <Block title="Задача" text={c.problem} />
                                <Block title="Решение" text={c.solution} />
                                <div>
                                    <p className="mb-3 text-xs font-semibold tracking-widest text-white/35 uppercase">
                                        Что сделали
                                    </p>
                                    <ul className="grid gap-2.5 sm:grid-cols-2">
                                        {c.scope.map((s) => (
                                            <li
                                                key={s}
                                                className="flex items-start gap-2.5 text-sm leading-6 text-white/70"
                                            >
                                                <CheckIcon
                                                    size={16}
                                                    weight="bold"
                                                    className="mt-1 shrink-0 text-accent"
                                                />
                                                {s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <p className="mb-3 text-xs font-semibold tracking-widest text-white/35 uppercase">
                                        Результат
                                    </p>
                                    <div className="grid gap-3 sm:grid-cols-3">
                                        {c.results.map((r) => (
                                            <div
                                                key={r.label}
                                                className="rounded-xl border border-white/8 bg-white/3 p-4"
                                            >
                                                <p className="text-xl font-bold text-accent">
                                                    {r.value}
                                                </p>
                                                <p className="mt-1 text-xs leading-5 text-white/45">
                                                    {r.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <aside className="space-y-5 rounded-xl border border-white/8 bg-white/3 p-5 text-sm">
                                <Meta label="Клиент" value={c.client} />
                                <Meta label="Срок" value={c.term} />
                                <Meta label="Бюджет" value={c.budget} />
                                <div>
                                    <p className="mb-2 text-xs text-white/40">Стек</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {c.stack.map((s) => (
                                            <span
                                                key={s}
                                                className="rounded-md border border-white/10 px-2 py-1 text-xs text-white/60"
                                            >
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.article>
    );
}

function Block({ title, text }: { title: string; text: string }) {
    return (
        <div>
            <p className="mb-2 text-xs font-semibold tracking-widest text-white/35 uppercase">
                {title}
            </p>
            <p className="leading-7 text-white/70">{text}</p>
        </div>
    );
}

function Meta({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-xs text-white/40">{label}</p>
            <p className="mt-1 font-medium">{value}</p>
        </div>
    );
}
