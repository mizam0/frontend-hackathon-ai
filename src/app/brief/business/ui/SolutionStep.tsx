"use client";

import { CheckCircle } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { ordersApi } from "@/api/orders";
import Controls from "@/components/brief/Controls";
import Stage from "@/components/brief/Stage";
import { useAuth } from "@/components/providers/AuthProvider";
import { errorMessage } from "@/lib/api";
import { daysWord, formatMoney } from "@/lib/format";
import type { Solution } from "@/types/brief";

type Props = {
    solutions: Solution[];
    orderId: string;
    needTraining: boolean;
    onChosen: () => void;
};

export default function SolutionStep({ solutions, orderId, needTraining, onChosen }: Props) {
    const { isVerified, verifyOpen, openVerify } = useAuth();
    const [selected, setSelected] = useState<string | null>(null);
    const [waiting, setWaiting] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const sending = useRef(false);

    const choose = useCallback(async () => {
        if (!selected || sending.current) return;
        sending.current = true;
        setBusy(true);
        setError("");
        try {
            await ordersApi.chooseSolution(orderId, selected);
            onChosen();
        } catch (e) {
            setError(errorMessage(e));
            setBusy(false);
            sending.current = false;
        }
    }, [selected, orderId, onChosen]);

    useEffect(() => {
        if (waiting && isVerified) {
            setWaiting(false);
            choose();
        }
    }, [waiting, isVerified, choose]);

    useEffect(() => {
        if (waiting && !verifyOpen && !isVerified) setWaiting(false);
    }, [waiting, verifyOpen, isVerified]);

    const submit = () => {
        if (isVerified) {
            choose();
            return;
        }
        setWaiting(true);
        openVerify();
    };

    return (
        <Stage
            stepKey="solutions"
            eyebrow="Готово"
            question="Мы подобрали варианты решения. Выберите подходящий."
            hint={needTraining ? "К цене любого варианта добавится обучение сотрудника: +5 000 ₽." : undefined}
            wide
        >
            <div className="max-h-[42vh] space-y-3 overflow-y-auto pr-1">
                {solutions.map((s) => {
                    const on = selected === s.id;
                    return (
                        <button
                            key={s.id}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setSelected(s.id)}
                            className={`block w-full cursor-pointer rounded-2xl border p-5 text-left transition ${
                                on ? "border-accent bg-accent/8" : "border-white/10 bg-white/4 hover:border-white/25"
                            }`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <p className="font-semibold">{s.title}</p>
                                <div className="flex shrink-0 items-center gap-2">
                                    <span className="font-bold">{formatMoney(s.price)}</span>
                                    {on && <CheckCircle size={20} weight="fill" className="text-accent" />}
                                </div>
                            </div>
                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/55">{s.description}</p>
                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/40">
                                <span>
                                    {s.deadlineDays} {daysWord(s.deadlineDays)}
                                </span>
                                {s.expectedBenefit && (
                                    <span className="line-clamp-1 text-accent/80">{s.expectedBenefit}</span>
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>

            <Controls
                onNext={submit}
                disabled={!selected}
                busy={busy}
                error={error}
                nextLabel={isVerified ? "Выбрать это решение" : "Выбрать и подтвердить почту"}
                hint={isVerified ? undefined : "Выбор фиксируем кодом из письма"}
            />
        </Stage>
    );
}
