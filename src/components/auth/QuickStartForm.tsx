"use client";

import { ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import RoleToggle from "@/app/auth/ui/RoleToggle";
import { useAuth } from "@/components/providers/AuthProvider";
import type { Role } from "@/types/user";

export default function QuickStartForm({ className = "" }: { className?: string }) {
    const router = useRouter();
    const { user, isLoading } = useAuth();
    const [role, setRole] = useState<Role>("BUSINESS");
    const [email, setEmail] = useState("");

    if (!isLoading && user) {
        return (
            <Link href="/profile" className={`btn ${className}`}>
                Перейти в кабинет <ArrowRight size={18} weight="bold" />
            </Link>
        );
    }

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const q = new URLSearchParams({ role: role === "BUSINESS" ? "business" : "specialist" });
        if (email.trim()) q.set("email", email.trim());
        router.push(`/auth?${q}`);
    };

    return (
        <form onSubmit={submit} className={`space-y-3 text-left ${className}`}>
            <RoleToggle value={role} onChange={setRole} />
            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    className="field"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Ваша почта"
                    aria-label="Ваша почта"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button className="btn shrink-0">
                    {role === "BUSINESS" ? "Описать задачу" : "Начать"}
                    <ArrowRight size={18} weight="bold" />
                </button>
            </div>
        </form>
    );
}
