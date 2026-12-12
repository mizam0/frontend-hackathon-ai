"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import type { ReactNode } from "react";

type Props = {
    onNext: () => void;
    onBack?: () => void;
    nextLabel?: string;
    disabled?: boolean;
    busy?: boolean;
    error?: string;
    hint?: ReactNode;
};

export default function Controls({ onNext, onBack, nextLabel = "Дальше", disabled, busy, error, hint }: Props) {
    return (
        <div className="mt-5">
            {error && (
                <p role="alert" className="mb-3 text-sm text-danger">
                    {error}
                </p>
            )}
            <div className="flex items-center gap-3">
                {onBack && (
                    <button
                        type="button"
                        onClick={onBack}
                        aria-label="Назад"
                        className="cursor-pointer rounded-xl border border-white/10 p-3 text-white/50 transition hover:border-white/30 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                    </button>
                )}
                <button type="button" className="btn" onClick={onNext} disabled={disabled || busy}>
                    {busy ? "Секунду…" : nextLabel} <ArrowRight size={18} weight="bold" />
                </button>
                {hint && <span className="ml-auto hidden text-xs text-white/30 sm:block">{hint}</span>}
            </div>
        </div>
    );
}
