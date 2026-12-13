"use client";

import { Phone, Star } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { formatDate } from "@/lib/format";
import type { PublicReview } from "@/types/review";

const LONG_COMMENT = 280;

export default function ReviewCard({ item: r, index = 0 }: { item: PublicReview; index?: number }) {
    const reduce = useReducedMotion();
    const [expanded, setExpanded] = useState(false);
    const company = r.business.companyName?.trim() || "Компания";
    const long = (r.comment?.length ?? 0) > LONG_COMMENT;

    return (
        <motion.article
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: Math.min(index % 3, 2) * 0.06 }}
            className="card flex flex-col p-6 transition hover:border-white/25"
        >
            <div className="flex items-center justify-between gap-3">
                <div className="flex gap-0.5" role="img" aria-label={`Оценка ${r.rating} из 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                            key={n}
                            size={18}
                            weight={n <= r.rating ? "fill" : "regular"}
                            className={n <= r.rating ? "text-accent" : "text-white/20"}
                        />
                    ))}
                </div>
                <time dateTime={r.createdAt} className="text-xs text-white/35">
                    {formatDate(r.createdAt)}
                </time>
            </div>

            {r.comment ? (
                <div className="mt-4 flex-1">
                    <p
                        className={`text-sm leading-7 wrap-break-word whitespace-pre-line text-white/70 ${
                            long && !expanded ? "line-clamp-6" : ""
                        }`}
                    >
                        {r.comment}
                    </p>
                    {long && (
                        <button
                            onClick={() => setExpanded((v) => !v)}
                            aria-expanded={expanded}
                            className="mt-2 cursor-pointer text-xs text-accent transition hover:text-accent-hover"
                        >
                            {expanded ? "Свернуть" : "Читать полностью"}
                        </button>
                    )}
                </div>
            ) : (
                <p className="mt-4 flex-1 text-sm text-white/30 italic">Без комментария</p>
            )}

            <div className="mt-6 flex items-center gap-3 border-t border-white/8 pt-4">
                <div
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-semibold text-accent"
                >
                    {company.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{company}</p>
                    {r.contactPhone && (
                        <a
                            href={`tel:${r.contactPhone.replace(/[^\d+]/g, "")}`}
                            className="mt-0.5 flex items-center gap-1.5 text-xs text-white/45 transition hover:text-white"
                        >
                            <Phone size={12} />
                            {r.contactPhone}
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
}
