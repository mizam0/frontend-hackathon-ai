"use client";

import { X } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

type Props = {
    label: string;
    progress: number;
    onClose: () => void;
    children: ReactNode;
};

export default function CutsceneShell({ label, progress, onClose, children }: Props) {
    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prev;
        };
    }, []);

    return (
        <motion.div
            className="bg-grid fixed inset-0 z-80 overflow-hidden bg-background"
            initial={{ clipPath: "inset(14% 10% 14% 10% round 36px)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
            <motion.div
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/6 blur-[150px]"
                animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="absolute inset-x-0 top-0 z-10 h-0.5 bg-white/5">
                <motion.div
                    className="h-full bg-accent"
                    animate={{ width: `${Math.min(1, Math.max(0, progress)) * 100}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                />
            </div>

            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 pt-6 sm:px-10">
                <span className="text-[11px] font-semibold tracking-[0.25em] text-white/40 uppercase">
                    180% <span className="mx-2 text-accent">/</span> {label}
                </span>
                <button
                    onClick={onClose}
                    aria-label="Выйти из брифа"
                    className="cursor-pointer rounded-full border border-white/10 p-2 text-white/50 transition hover:border-white/30 hover:text-white"
                >
                    <X size={18} />
                </button>
            </div>

            <div className="relative h-full">{children}</div>
        </motion.div>
    );
}
