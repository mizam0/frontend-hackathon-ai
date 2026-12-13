"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <div className="mt-12 divide-y divide-white/8 border-y border-white/8">
            {items.map((item, i) => {
                const isOpen = open === i;
                return (
                    <div key={item.q}>
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpen(isOpen ? null : i)}
                            className="flex w-full items-center justify-between gap-6 py-5 text-left transition hover:text-accent"
                        >
                            <span className="text-base font-semibold sm:text-lg">{item.q}</span>
                            <PlusIcon
                                size={20}
                                weight="bold"
                                className={`shrink-0 transition-transform ${isOpen ? "rotate-45 text-accent" : "text-white/40"}`}
                            />
                        </button>
                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="overflow-hidden"
                                >
                                    <p className="pb-6 text-sm leading-7 text-muted">{item.a}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}
