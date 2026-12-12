"use client";

import { useState } from "react";

import { useAuth } from "@/components/providers/AuthProvider";

import ProfileForm from "../ProfileForm";
import AssignmentsTab from "./AssignmentsTab";
import DisciplineTab from "./DisciplineTab";
import OverviewTab from "./OverviewTab";
import VerificationTab from "./VerificationTab";

const TABS = [
    ["overview", "Обзор"],
    ["assignments", "Задания"],
    ["verification", "Верификация"],
    ["discipline", "Дисциплина"],
    ["profile", "Профиль"],
] as const;

type Tab = (typeof TABS)[number][0];

export default function SpecialistCabinet() {
    const { user } = useAuth();
    const [tab, setTab] = useState<Tab>("overview");

    return (
        <main className="mx-auto max-w-5xl px-6 py-12">
            <p className="eyebrow">Кабинет специалиста</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{user?.name || user?.email}</h1>

            <div className="mt-8 flex gap-1 overflow-x-auto border-b border-white/10">
                {TABS.map(([k, l]) => (
                    <button
                        key={k}
                        onClick={() => setTab(k)}
                        className={`-mb-px shrink-0 cursor-pointer border-b-2 px-4 py-3 text-sm font-medium transition ${
                            tab === k ? "border-accent text-white" : "border-transparent text-white/40 hover:text-white"
                        }`}
                    >
                        {l}
                    </button>
                ))}
            </div>

            <div className="mt-8">
                {tab === "overview" && <OverviewTab goTo={setTab} />}
                {tab === "assignments" && <AssignmentsTab />}
                {tab === "verification" && <VerificationTab />}
                {tab === "discipline" && <DisciplineTab />}
                {tab === "profile" && <ProfileForm />}
            </div>
        </main>
    );
}
