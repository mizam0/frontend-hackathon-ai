"use client";

import { Briefcase, Code } from "@phosphor-icons/react";
import { motion } from "framer-motion";

import type { Role } from "@/types/user";

const options: { value: Role; label: string; icon: typeof Code }[] = [
    { value: "BUSINESS", label: "Бизнес", icon: Briefcase },
    { value: "SPECIALIST", label: "IT-специалист", icon: Code },
];

export default function RoleToggle({ value, onChange }: { value: Role; onChange: (role: Role) => void }) {
    return (
        <div className="relative grid grid-cols-2 rounded-xl border border-white/10 bg-white/5 p-1">
            {options.map(({ value: v, label, icon: Icon }) => {
                const active = v === value;
                return (
                    <button
                        key={v}
                        type="button"
                        onClick={() => onChange(v)}
                        className={`relative z-10 flex cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition ${
                            active ? "text-black" : "text-white/60 hover:text-white"
                        }`}
                    >
                        {active && (
                            <motion.span
                                layoutId="role-pill"
                                className="absolute inset-0 -z-10 rounded-lg bg-accent"
                                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            />
                        )}
                        <Icon size={18} weight="bold" />
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
