"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Thinking({ phrases }: { phrases: string[] }) {
    const [i, setI] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setI((v) => (v + 1) % phrases.length), 2800);
        return () => clearInterval(t);
    }, [phrases.length]);

    return (
        <div className="flex h-full flex-col items-center justify-center gap-8 px-6 text-center">
            <div className="flex h-10 items-end gap-1.5" aria-hidden>
                {[0, 1, 2, 3, 4].map((b) => (
                    <motion.span
                        key={b}
                        className="w-1.5 rounded-full bg-accent"
                        animate={{ height: ["20%", "100%", "20%"] }}
                        transition={{ duration: 1.1, repeat: Infinity, delay: b * 0.12, ease: "easeInOut" }}
                    />
                ))}
            </div>
            <div className="h-8" role="status" aria-live="polite">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={i}
                        className="text-lg text-white/70"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35 }}
                    >
                        {phrases[i]}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    );
}
