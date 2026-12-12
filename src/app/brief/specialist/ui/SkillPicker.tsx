"use client";

import { motion } from "framer-motion";

import type { SkillCategory } from "@/types/skill";

export type SkillLevels = Record<string, number>;

const LEVELS = [
    { value: 1, label: "Начальный" },
    { value: 2, label: "Средний" },
    { value: 3, label: "Профи" },
];

type Props = {
    categories: SkillCategory[];
    value: SkillLevels;
    onChange: (v: SkillLevels) => void;
};

export default function SkillPicker({ categories, value, onChange }: Props) {
    const toggle = (id: string) => {
        const next = { ...value };
        if (next[id]) delete next[id];
        else next[id] = 2;
        onChange(next);
    };

    const names = new Map(categories.flatMap((c) => c.skills.map((s) => [s.id, s.name] as const)));
    const selected = Object.keys(value);

    return (
        <div className="space-y-6">
            <div className="max-h-[38vh] space-y-5 overflow-y-auto pr-2">
                {categories.map((cat) => (
                    <div key={cat.id}>
                        <p className="mb-2 text-[11px] font-semibold tracking-widest text-white/35 uppercase">
                            {cat.name}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {cat.skills.map((s) => {
                                const on = !!value[s.id];
                                return (
                                    <button
                                        key={s.id}
                                        type="button"
                                        onClick={() => toggle(s.id)}
                                        aria-pressed={on}
                                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition ${
                                            on
                                                ? "border-accent bg-accent/10 text-accent"
                                                : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                                        }`}
                                    >
                                        {s.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {selected.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-h-[22vh] space-y-2 overflow-y-auto border-t border-white/10 pt-4 pr-2"
                >
                    {selected.map((id) => (
                        <div key={id} className="flex items-center justify-between gap-3">
                            <span className="truncate text-sm">{names.get(id)}</span>
                            <div className="flex shrink-0 gap-1">
                                {LEVELS.map((l) => (
                                    <button
                                        key={l.value}
                                        type="button"
                                        onClick={() => onChange({ ...value, [id]: l.value })}
                                        className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs transition ${
                                            value[id] === l.value
                                                ? "bg-accent font-semibold text-black"
                                                : "bg-white/5 text-white/50 hover:bg-white/10"
                                        }`}
                                    >
                                        {l.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
