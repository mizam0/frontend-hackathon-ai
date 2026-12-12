"use client";

import type { KeyboardEvent } from "react";

import Controls from "./Controls";

type Props = {
    value: string;
    onChange: (v: string) => void;
    onNext: () => void;
    onBack?: () => void;
    min?: number;
    rows?: number;
    placeholder?: string;
    nextLabel?: string;
    optional?: boolean;
    multiline?: boolean;
    error?: string;
    busy?: boolean;
    max?: number;
};

export default function TextAnswer({
    value,
    onChange,
    onNext,
    onBack,
    min = 0,
    rows = 5,
    placeholder = "Ваш ответ…",
    nextLabel,
    optional,
    multiline = true,
    error,
    busy,
    max = 10000,
}: Props) {
    const len = value.trim().length;
    const ready = optional ? true : len >= min;

    const onKey = (e: KeyboardEvent) => {
        if (e.key !== "Enter") return;
        if (multiline && !(e.metaKey || e.ctrlKey)) return;
        e.preventDefault();
        if (ready && !busy) onNext();
    };

    return (
        <div>
            {multiline ? (
                <textarea
                    autoFocus
                    rows={rows}
                    className="field resize-none text-base leading-7"
                    placeholder={placeholder}
                    maxLength={max}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={onKey}
                />
            ) : (
                <input
                    autoFocus
                    className="field text-base"
                    placeholder={placeholder}
                    maxLength={max}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={onKey}
                />
            )}

            {min > 0 && !optional && len < min && len > 0 ? (
                <p className="mt-2 text-xs text-white/35">
                    Ещё хотя бы {min - len} симв. — так нам проще вас понять
                </p>
            ) : (
                value.length > max * 0.8 && (
                    <p className="mt-2 text-right text-xs text-white/35">
                        {value.length} / {max}
                    </p>
                )
            )}

            <Controls
                onNext={onNext}
                onBack={onBack}
                disabled={!ready}
                busy={busy}
                error={error}
                nextLabel={nextLabel ?? (optional && len === 0 ? "Пропустить" : "Дальше")}
                hint={multiline ? "Ctrl + Enter" : "Enter"}
            />
        </div>
    );
}
