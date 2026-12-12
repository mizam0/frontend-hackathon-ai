"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import Reveal from "@/components/ui/Reveal";
import type { TeamMember } from "@/data/team";

import TeamModal from "./TeamModal";

export default function TeamSection({ team }: { team: TeamMember[] }) {
    const [selected, setSelected] = useState<TeamMember | null>(null);

    return (
        <section id="team" className="scroll-mt-20 border-y border-white/6 bg-white/1.5 px-6 py-28">
            <div className="mx-auto max-w-7xl">
                <Reveal className="mb-20 max-w-2xl">
                    <p className="eyebrow">Наши люди</p>
                    <h2 className="mt-5 text-4xl leading-tight font-bold sm:text-6xl">
                        Разные направления.
                        <span className="text-white/35"> Общая цель.</span>
                    </h2>
                    <p className="mt-6 leading-8 text-white/40">
                        Каждый из нас обладает собственным опытом и специализацией. Вместе мы объединяем разработку
                        программного обеспечения, инженерные решения, игровые технологии и искусственный интеллект.
                    </p>
                </Reveal>

                <div className="space-y-12">
                    {team.map((m, i) => (
                        <motion.article
                            key={m.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.65, ease: "easeOut" }}
                            className={`card group grid overflow-hidden rounded-3xl transition duration-500 hover:border-accent/25 lg:grid-cols-2 ${
                                i % 2 ? "lg:[&>div:first-child]:order-2" : ""
                            }`}
                        >
                            <div className="relative min-h-87.5 overflow-hidden bg-[#202020] sm:min-h-112.5">
                                <Image
                                    src={m.image}
                                    alt={m.name}
                                    fill
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="object-cover transition duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
                                <div className="absolute bottom-7 left-7">
                                    <span className="text-xs tracking-[0.2em] text-accent">TEAM MEMBER / 0{i + 1}</span>
                                    <p className="mt-2 text-2xl font-bold">{m.position}</p>
                                </div>
                            </div>

                            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
                                <div className="mb-8 flex items-center justify-between">
                                    <span className="text-xs tracking-[0.2em] text-white/25 uppercase">
                                        0{i + 1} / 0{team.length}
                                    </span>
                                    <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
                                </div>

                                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{m.name}</h3>
                                <p className="mt-4 text-sm leading-7 font-medium text-accent">{m.specialty}</p>
                                <p className="mt-7 text-sm leading-8 text-white/45">{m.description}</p>

                                <div className="mt-8 flex flex-wrap gap-2">
                                    {m.tags.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-xs text-white/55"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setSelected(m)}
                                    className="mt-10 flex w-fit cursor-pointer items-center gap-3 border-b border-accent/40 pb-2 text-sm font-semibold text-accent transition-all hover:gap-5 hover:border-accent"
                                >
                                    Подробнее об участнике <span>↗</span>
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selected && <TeamModal member={selected} onClose={() => setSelected(null)} />}
            </AnimatePresence>
        </section>
    );
}
