"use client";

import { ArrowLeft, House } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
    code: string;
    title: string;
    text: string;
    joke?: string;
    actions?: ReactNode;
};

export default function ErrorScreen({ code, title, text, joke, actions }: Props) {
    return (
        <main className="bg-grid relative flex min-h-[78vh] items-center justify-center overflow-hidden px-6 py-20">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-105 w-105 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative max-w-xl text-center"
            >
                <div className="animate-glitch text-[120px] leading-none font-black tracking-tighter text-accent sm:text-[160px]">
                    {code}
                </div>
                <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{title}</h1>
                <p className="mt-4 text-muted">{text}</p>
                {joke && (
                    <p className="mx-auto mt-6 max-w-md rounded-xl border border-dashed border-white/15 px-4 py-3 text-sm text-white/60 italic">
                        {joke}
                    </p>
                )}

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                    {actions ?? (
                        <>
                            <Link href="/" className="btn">
                                <House size={18} weight="bold" /> На главную
                            </Link>
                            <Link href="/profile" className="btn-outline">
                                <ArrowLeft size={18} /> В кабинет
                            </Link>
                        </>
                    )}
                </div>
            </motion.div>
        </main>
    );
}
