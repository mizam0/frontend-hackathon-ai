"use client";

import { useState } from "react";

import { assignmentsApi } from "@/api/specialist";
import { useAuth } from "@/components/providers/AuthProvider";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";
import { daysWord, formatDateTime, formatMoney } from "@/lib/format";
import type { Assignment, AssignmentStatus } from "@/types/assignment";

import AssignmentModal from "./AssignmentModal";

const STATUS: Record<AssignmentStatus, { label: string; cls: string }> = {
    OFFERED: { label: "Новое предложение", cls: "border-accent/30 bg-accent/10 text-accent" },
    ACCEPTED: { label: "Принято", cls: "border-accent/30 bg-accent/10 text-accent" },
    DECLINED: { label: "Отклонено", cls: "border-white/10 bg-white/5 text-white/50" },
    SKIPPED: { label: "Пропущено", cls: "border-danger/30 bg-danger/10 text-danger" },
    DISPUTING: { label: "Оспаривается", cls: "border-warning/30 bg-warning/10 text-warning" },
    CANCELLED: { label: "Отменено", cls: "border-white/10 bg-white/5 text-white/50" },
    REPLACED: { label: "Заменено", cls: "border-white/10 bg-white/5 text-white/50" },
    EXPIRED: { label: "Истекло", cls: "border-white/10 bg-white/5 text-white/50" },
};

const OPEN: AssignmentStatus[] = ["OFFERED", "ACCEPTED", "DISPUTING"];

export default function AssignmentsTab() {
    const { isVerified, openVerify } = useAuth();
    const { data, loading, error, reload } = useLoad(assignmentsApi.list, [isVerified]);
    const [openId, setOpenId] = useState<string | null>(null);

    if (!isVerified) {
        return (
            <div className="card flex flex-col items-start gap-4 p-8">
                <h2 className="text-xl font-semibold">Подтвердите почту, чтобы видеть задания</h2>
                <button className="btn" onClick={openVerify}>
                    Ввести код
                </button>
            </div>
        );
    }

    if (loading && !data) return <Spinner />;
    if (error) return <p className="text-danger">{error}</p>;

    const items = data ?? [];
    const current = items.filter((a) => OPEN.includes(a.status));
    const past = items.filter((a) => !OPEN.includes(a.status));

    return (
        <div className="space-y-8">
            {items.length === 0 && (
                <div className="card p-8 text-center text-muted">
                    Заданий пока нет. Включите «Принимаю заказы» на вкладке «Обзор».
                </div>
            )}

            {current.length > 0 && (
                <Section title="Актуальные">
                    {current.map((a) => (
                        <Row key={a.id} a={a} onOpen={() => setOpenId(a.id)} />
                    ))}
                </Section>
            )}
            {past.length > 0 && (
                <Section title="История">
                    {past.map((a) => (
                        <Row key={a.id} a={a} onOpen={() => setOpenId(a.id)} />
                    ))}
                </Section>
            )}

            <AssignmentModal id={openId} onClose={() => setOpenId(null)} onChanged={reload} />
        </div>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div>
            <p className="mb-3 text-xs font-semibold tracking-widest text-white/35 uppercase">{title}</p>
            <div className="space-y-3">{children}</div>
        </div>
    );
}

function Row({ a, onOpen }: { a: Assignment; onOpen: () => void }) {
    const s = STATUS[a.status];
    return (
        <button
            onClick={onOpen}
            className="card flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 p-5 text-left transition hover:border-accent/40"
        >
            <div className="min-w-0">
                <p className="truncate font-medium">{a.order.title ?? "Заказ"}</p>
                <p className="mt-1 text-xs text-white/40">
                    {formatMoney(a.price)} · {a.deadlineDays} {daysWord(a.deadlineDays)}
                    {a.status === "OFFERED" && ` · ответить до ${formatDateTime(a.expiresAt)}`}
                </p>
            </div>
            <span className={`rounded-full border px-3 py-1 text-xs font-medium ${s.cls}`}>{s.label}</span>
        </button>
    );
}
