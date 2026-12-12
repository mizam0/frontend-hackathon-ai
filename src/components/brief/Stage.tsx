"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
    stepKey: string;
    eyebrow?: string;
    question: string;
    hint?: string;
    wide?: boolean;
    children?: ReactNode;
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Stage({ stepKey, eyebrow, question, hint, wide = false, children }: Props) {
    const reduce = useReducedMotion();
    const words = question.split(" ");

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={stepKey}
                className="mx-auto flex h-full w-full max-w-5xl flex-col justify-center px-6 py-24 sm:px-10"
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
            >
                <motion.div
                    className="self-end text-left lg:mr-[7%] lg:w-[58%]"
                    initial={reduce ? false : { opacity: 0, x: 90 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { x: 50, opacity: 0 }}
                    transition={{ duration: 0.7, ease }}
                >
                    {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
                    <h2 className="text-2xl leading-snug font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                        {words.map((w, i) => (
                            <motion.span
                                key={i}
                                className="mr-[0.28em] inline-block"
                                initial={reduce ? false : { opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.25 + Math.min(i, 30) * 0.03, ease }}
                            >
                                {w}
                            </motion.span>
                        ))}
                    </h2>
                    {hint && <p className="mt-4 text-sm leading-6 text-muted">{hint}</p>}
                </motion.div>

                {children && (
                    <motion.div
                        className={`mt-10 w-full lg:ml-[7%] ${wide ? "lg:w-[70%]" : "lg:w-[48%]"}`}
                        initial={reduce ? false : { opacity: 0, x: -90 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduce ? undefined : { x: -50, opacity: 0 }}
                        transition={{ duration: 0.7, delay: 0.45, ease }}
                    >
                        {children}
                    </motion.div>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
