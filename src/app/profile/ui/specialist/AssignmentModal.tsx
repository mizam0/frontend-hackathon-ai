"use client";

import { useEffect, useState } from "react";

import { assignmentsApi } from "@/api/specialist";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import { errorMessage } from "@/lib/api";
import { daysWord, formatDateTime, formatMoney } from "@/lib/format";
import { SPECIALIST_ORDER_STATUS, TONE_CLASS } from "@/lib/order-status";
import { digitsOnly } from "@/lib/validation";
import type { Assignment, DisputeStatus } from "@/types/assignment";

import DeliveryUpload from "./DeliveryUpload";

const DISPUTE_STATUS: Record<DisputeStatus, string> = {
    PENDING: "на рассмотрении",
    ADJUSTED: "условия изменены",
    REJECTED: "отклонено, условия прежние",
};

type Props = { id: string | null; onClose: () => void; onChanged: () => void };
type Mode = "view" | "decline" | "dispute";

export default function AssignmentModal({ id, onClose, onChanged }: Props) {
    const [a, setA] = useState<Assignment | null>(null);
    const [mode, setMode] = useState<Mode>("view");
    const [reason, setReason] = useState("");
    const [price, setPrice] = useState("");
    const [days, setDays] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        setA(null);
        setMode("view");
        setReason("");
        setPrice("");
        setDays("");
        setError("");
        if (!id) return;
        assignmentsApi
            .byId(id)
            .then(setA)
            .catch((e) => setError(errorMessage(e)));
    }, [id]);

    const run = async (fn: () => Promise<unknown>, close = true) => {
        setBusy(true);
        setError("");
        try {
            await fn();
            onChanged();
            if (close) onClose();
            else if (id) setA(await assignmentsApi.byId(id));
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    const orderStatus = SPECIALIST_ORDER_STATUS[a?.order.status ?? "SEARCHING"];
    const offered = a?.status === "OFFERED";
    const canDispute = offered && new Date(a!.disputeUntil) > new Date() && !a!.dispute;
    const canDeliver = a?.status === "ACCEPTED" && ["IN_PROGRESS", "REVISION"].includes(a.order.status);

    return (
        <Modal open={!!id} onClose={onClose} title={a?.order.title ?? "Задание"} wide>
            {!a && !error && <Spinner />}
            {!a && error && <p className="text-danger">{error}</p>}

            {a && (
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-3">
                        <Box label="Оплата" value={formatMoney(a.price)} />
                        <Box label="Срок" value={`${a.deadlineDays} ${daysWord(a.deadlineDays)}`} />
                    </div>

                    {a.status !== "OFFERED" && (
                        <div className={`rounded-xl border p-4 text-sm ${TONE_CLASS[orderStatus.tone]}`}>
                            <p className="font-medium">{orderStatus.label}</p>
                            <p className="mt-1 text-white/60">{orderStatus.hint}</p>
                        </div>
                    )}

                    {a.order.skillSlugs.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {a.order.skillSlugs.map((s) => (
                                <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                                    {s}
                                </span>
                            ))}
                        </div>
                    )}

                    {a.order.technicalSpec && (
                        <div>
                            <p className="mb-2 text-xs font-semibold tracking-widest text-white/35 uppercase">
                                Техническое задание
                            </p>
                            <p className="max-h-64 overflow-y-auto text-sm leading-7 whitespace-pre-line text-white/70">
                                {a.order.technicalSpec}
                            </p>
                        </div>
                    )}

                    {a.order.latePenaltyPercent > 0 && (
                        <p className="text-sm text-warning">
                            Из-за просрочки удерживается {a.order.latePenaltyPercent}% от выплаты.
                        </p>
                    )}

                    {a.dispute && (
                        <div className="rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm">
                            <p className="font-medium text-warning">Оспаривание: {DISPUTE_STATUS[a.dispute.status] ?? a.dispute.status}</p>
                            <p className="mt-1 text-white/60">{a.dispute.reason}</p>
                            {a.dispute.moderatorNote && (
                                <p className="mt-2 text-white/80">Модератор: {a.dispute.moderatorNote}</p>
                            )}
                        </div>
                    )}

                    {a.declineReason && <p className="text-sm text-muted">Причина отказа: {a.declineReason}</p>}

                    {offered && mode === "view" && (
                        <div className="space-y-3">
                            <p className="text-xs text-white/40">Ответить нужно до {formatDateTime(a.expiresAt)}</p>
                            {error && <p className="text-sm text-danger">{error}</p>}
                            <div className="flex flex-wrap gap-3">
                                <button className="btn" disabled={busy} onClick={() => run(() => assignmentsApi.accept(a.id))}>
                                    Принять заказ
                                </button>
                                {canDispute && (
                                    <button className="btn-outline" onClick={() => setMode("dispute")}>
                                        Оспорить условия
                                    </button>
                                )}
                                <button className="btn-outline" onClick={() => setMode("decline")}>
                                    Отказаться
                                </button>
                            </div>
                            {canDispute && (
                                <p className="text-xs text-white/35">
                                    Оспорить можно до {formatDateTime(a.disputeUntil)}, один раз.
                                </p>
                            )}
                        </div>
                    )}

                    {mode === "decline" && (
                        <div className="space-y-3">
                            <textarea
                                className="field resize-none"
                                rows={3}
                                maxLength={2000}
                                placeholder="Почему отказываетесь? (минимум 5 символов)"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            />
                            <p className="text-xs text-white/35">Отказы учитываются в дисциплине: 3 отказа = 1 предупреждение.</p>
                            {error && <p className="text-sm text-danger">{error}</p>}
                            <div className="flex gap-3">
                                <button
                                    className="btn"
                                    disabled={busy || reason.trim().length < 5}
                                    onClick={() => run(() => assignmentsApi.decline(a.id, reason.trim()))}
                                >
                                    Подтвердить отказ
                                </button>
                                <button className="btn-outline" onClick={() => setMode("view")}>
                                    Назад
                                </button>
                            </div>
                        </div>
                    )}

                    {mode === "dispute" && (
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    className="field"
                                    inputMode="numeric"
                                    placeholder="Ваша цена, ₽"
                                    aria-label="Ваша цена, ₽"
                                    maxLength={9}
                                    value={price}
                                    onChange={(e) => setPrice(digitsOnly(e.target.value, 9).replace(/^0+/, ""))}
                                />
                                <input
                                    className="field"
                                    inputMode="numeric"
                                    placeholder="Срок, дней (1–365)"
                                    aria-label="Срок, дней"
                                    maxLength={3}
                                    value={days}
                                    onChange={(e) => {
                                        const d = digitsOnly(e.target.value, 3).replace(/^0+/, "");
                                        setDays(d && Number(d) > 365 ? "365" : d);
                                    }}
                                />
                            </div>
                            <textarea
                                className="field resize-none"
                                rows={3}
                                maxLength={3000}
                                placeholder="Обоснование (минимум 10 символов)"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            />
                            {error && <p className="text-sm text-danger">{error}</p>}
                            <div className="flex gap-3">
                                <button
                                    className="btn"
                                    disabled={busy || reason.trim().length < 10 || (!price && !days)}
                                    onClick={() =>
                                        run(() =>
                                            assignmentsApi.dispute(a.id, {
                                                reason: reason.trim(),
                                                ...(price ? { proposedPrice: Number(price) } : {}),
                                                ...(days ? { proposedDays: Number(days) } : {}),
                                            }),
                                        )
                                    }
                                >
                                    Отправить
                                </button>
                                <button className="btn-outline" onClick={() => setMode("view")}>
                                    Назад
                                </button>
                            </div>
                        </div>
                    )}

                    {canDeliver && <DeliveryUpload orderId={a.order.id} onDone={() => run(async () => {}, false)} />}
                </div>
            )}
        </Modal>
    );
}

function Box({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-xl border border-white/8 bg-white/3 p-4">
            <p className="text-xs text-white/40">{label}</p>
            <p className="mt-1 text-lg font-semibold">{value}</p>
        </div>
    );
}
