"use client";

import { CheckCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

import { businessBriefsApi } from "@/api/briefs";
import { ordersApi } from "@/api/orders";
import { errorMessage } from "@/lib/api";
import { daysWord, formatMoney } from "@/lib/format";
import type { Solution } from "@/types/brief";
import type { OrderDetail } from "@/types/order";

export default function SolutionPicker({ order, onDone }: { order: OrderDetail; onDone: () => void }) {
    const [solutions, setSolutions] = useState<Solution[]>(
        (order.brief?.solutions ?? []).map((s) => ({
            ...s,
            description: "",
            expectedBenefit: "",
            difficulty: 0,
        })),
    );
    const [selected, setSelected] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!order.briefId) return;
        businessBriefsApi
            .byId(order.briefId)
            .then((b) => b.solutions?.length && setSolutions(b.solutions))
            .catch(() => {});
    }, [order.briefId]);

    const choose = async () => {
        if (!selected) return;
        setBusy(true);
        setError("");
        try {
            await ordersApi.chooseSolution(order.id, selected);
            onDone();
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="space-y-5">
            <div>
                <h2 className="text-xl font-semibold">Выберите вариант решения</h2>
                <p className="mt-1 text-sm text-muted">После выбора мы начнём подбор исполнителя.</p>
            </div>

            <div className="grid gap-3 lg:grid-cols-3">
                {solutions.map((s) => {
                    const on = selected === s.id;
                    return (
                        <button
                            key={s.id}
                            onClick={() => setSelected(s.id)}
                            aria-pressed={on}
                            className={`flex cursor-pointer flex-col rounded-2xl border p-5 text-left transition ${
                                on ? "border-accent bg-accent/5" : "border-white/10 bg-white/3 hover:border-white/25"
                            }`}
                        >
                            <div className="flex items-start justify-between gap-2">
                                <p className="font-semibold">{s.title}</p>
                                {on && <CheckCircle size={20} weight="fill" className="shrink-0 text-accent" />}
                            </div>
                            {s.description && <p className="mt-3 text-sm leading-6 text-white/60">{s.description}</p>}
                            {s.expectedBenefit && (
                                <p className="mt-3 text-sm leading-6 text-accent/80">{s.expectedBenefit}</p>
                            )}
                            <div className="mt-auto flex items-end justify-between pt-5">
                                <span className="text-xl font-bold">{formatMoney(s.price)}</span>
                                <span className="text-xs text-white/40">
                                    {s.deadlineDays} {daysWord(s.deadlineDays)}
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>

            {order.needTraining && (
                <p className="text-xs text-white/40">К цене добавится обучение сотрудника: +5 000 ₽.</p>
            )}
            {error && <p className="text-sm text-danger">{error}</p>}
            <button className="btn" disabled={!selected || busy} onClick={choose}>
                {busy ? "Секунду…" : "Выбрать это решение"}
            </button>
        </div>
    );
}
