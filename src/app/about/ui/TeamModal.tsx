"use client";

import { X } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, type ReactNode } from "react";

import type { TeamMember } from "@/data/team";

function SectionTitle({ children }: { children: ReactNode }) {
    return (
        <h3 className="flex items-center gap-3 text-lg font-semibold">
            <span className="h-5 w-1 rounded-full bg-accent" />
            {children}
        </h3>
    );
}

export default function TeamModal({ member, onClose }: { member: TeamMember; onClose: () => void }) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`Информация об участнике: ${member.name}`}
                className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[#151515] shadow-2xl"
            >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/8 bg-[#151515]/95 px-6 py-5 backdrop-blur-xl">
                    <div>
                        <p className="eyebrow">Участник команды</p>
                        <p className="mt-1 font-semibold">{member.position}</p>
                    </div>
                    <button
                        onClick={onClose}
                        aria-label="Закрыть"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-accent/40 hover:text-accent"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="p-6 sm:p-9">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                        <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                            <Image src={member.image} alt={member.name} fill sizes="128px" className="object-cover" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{member.name}</h2>
                            <p className="mt-3 text-sm text-accent">{member.specialty}</p>
                        </div>
                    </div>

                    <div className="mt-9 space-y-9">
                        <section>
                            <SectionTitle>Образование</SectionTitle>
                            <p className="mt-4 text-sm leading-8 whitespace-pre-line text-white/55">{member.education}</p>
                        </section>

                        <section>
                            <SectionTitle>Опыт и деятельность</SectionTitle>
                            <p className="mt-4 text-sm leading-8 whitespace-pre-line text-white/55">
                                {member.experience}
                            </p>
                        </section>

                        <section>
                            <SectionTitle>Проекты</SectionTitle>
                            <div className="mt-4 grid gap-3">
                                {member.projects.map((p) => (
                                    <div key={p.name} className="rounded-2xl border border-white/8 bg-white/3 p-5">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <h4 className="font-semibold">{p.name}</h4>
                                            {p.link && (
                                                <a
                                                    href={p.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs text-accent transition hover:opacity-70"
                                                >
                                                    Открыть проект ↗
                                                </a>
                                            )}
                                        </div>
                                        <p className="mt-3 text-sm leading-7 text-white/45">{p.description}</p>
                                        {p.technologies && <p className="mt-4 text-xs text-white/30">{p.technologies}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <SectionTitle>Достижения</SectionTitle>
                            <div className="mt-4 space-y-3">
                                {member.achievements.map((a, i) => (
                                    <div key={i} className="flex gap-3 text-sm leading-7 text-white/55">
                                        <span className="mt-1 text-accent">↗</span>
                                        {a}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <SectionTitle>Технологии и компетенции</SectionTitle>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {member.skills.map((s) => (
                                    <span
                                        key={s}
                                        className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-xs text-white/60"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
