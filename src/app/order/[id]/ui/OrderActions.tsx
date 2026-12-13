"use client";

import { DownloadSimple } from "@phosphor-icons/react";
import { useState } from "react";

import { deliveriesApi, ordersApi } from "@/api/orders";
import { useCountdown } from "@/hooks/useCountdown";
import { errorMessage } from "@/lib/api";
import { formatDuration, formatMoney, toNumber } from "@/lib/format";
import type { OrderDetail } from "@/types/order";

import ReviewForm from "./ReviewForm";
import ReviewStatus from "./ReviewStatus";
import SolutionPicker from "./SolutionPicker";

type Props = { order: OrderDetail; onChanged: () => void };

export default function OrderActions({ order, onChanged }: Props) {
    switch (order.status) {
        case "SOLUTIONS_PENDING":
            return <SolutionPicker order={order} onDone={onChanged} />;
        case "AWAITING_PAYMENT":
        case "PAYMENT_OVERDUE":
            return <Pay order={order} onChanged={onChanged} />;
        case "AWAITING_BUSINESS_CONFIRM":
            return <ConfirmTerms order={order} onChanged={onChanged} />;
        case "PAUSED":
            return <Reactivate order={order} onChanged={onChanged} />;
        case "AWAITING_BUSINESS_REVIEW":
            return <Review order={order} onChanged={onChanged} />;
        case "COMPLETED":
        case "TRAINING":
            return order.review ? (
                <ReviewStatus review={order.review} />
            ) : (
                <ReviewForm orderId={order.id} onSubmitted={onChanged} />
            );
        default:
            return null;
    }
}

function Panel({
    title,
    text,
    children,
}: {
    title: string;
    text?: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="card p-6 sm:p-8">
            <h2 className="text-xl font-semibold">{title}</h2>
            {text && <p className="mt-2 text-sm leading-6 text-muted">{text}</p>}
            {children && <div className="mt-5">{children}</div>}
        </div>
    );
}

function useAction(onChanged: () => void) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const run = async (fn: () => Promise<unknown>) => {
        setBusy(true);
        setError("");
        try {
            await fn();
            onChanged();
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setBusy(false);
        }
    };
    return { busy, error, run };
}

function Pay({ order, onChanged }: Props) {
    const overdue = order.status === "PAYMENT_OVERDUE";
    const left = useCountdown(overdue ? order.paymentGraceUntil : order.paymentDueAt);
    const { busy, error, run } = useAction(onChanged);
    const total = toNumber(order.price);

    return (
        <Panel
            title={overdue ? "Оплата просрочена" : "Внесите оплату на эскроу"}
            text="Деньги хранятся на эскроу и уходят исполнителю только после вашей приёмки работы."
        >
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs text-white/40">К оплате</p>
                    <p className="text-3xl font-bold">{formatMoney(total)}</p>
                    {toNumber(order.trainingSurcharge) > 0 && (
                        <p className="mt-1 text-xs text-white/40">
                            включая обучение: {formatMoney(order.trainingSurcharge)}
                        </p>
                    )}
                </div>
                <div className="text-right">
                    <p className="text-xs text-white/40">
                        {overdue ? "Льготный период" : "Осталось на оплату"}
                    </p>
                    <p className={`font-mono text-2xl ${overdue ? "text-danger" : "text-warning"}`}>
                        {formatDuration(left)}
                    </p>
                </div>
            </div>
            {error && <p className="mt-4 text-sm text-danger">{error}</p>}
            <button
                className="btn mt-6"
                disabled={busy}
                onClick={() => run(() => ordersApi.pay(order.id))}
            >
                {busy ? "Оплачиваем…" : "Внести на эскроу"}
            </button>
        </Panel>
    );
}

function ConfirmTerms({ order, onChanged }: Props) {
    const { busy, error, run } = useAction(onChanged);
    const left = useCountdown(order.confirmUntil);

    return (
        <Panel
            title="Подтвердите новые условия"
            text="Исполнитель и модератор согласовали изменённые цену или срок. Примите их, чтобы продолжить."
        >
            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/8 bg-white/3 p-4">
                    <p className="text-xs text-white/40">Цена</p>
                    <p className="mt-1 text-lg font-semibold">{formatMoney(order.price)}</p>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/3 p-4">
                    <p className="text-xs text-white/40">Срок</p>
                    <p className="mt-1 text-lg font-semibold">{order.deadlineDays ?? "—"} дн.</p>
                </div>
            </div>
            {order.confirmUntil && (
                <p className="mt-4 text-sm text-warning">
                    Нужно ответить за {formatDuration(left)}
                </p>
            )}
            {error && <p className="mt-4 text-sm text-danger">{error}</p>}
            <div className="mt-5 flex flex-wrap gap-3">
                <button
                    className="btn"
                    disabled={busy}
                    onClick={() => run(() => ordersApi.confirmTerms(order.id, true))}
                >
                    Принять условия
                </button>
                <button
                    className="btn-outline"
                    disabled={busy}
                    onClick={() => run(() => ordersApi.confirmTerms(order.id, false))}
                >
                    Отклонить
                </button>
            </div>
        </Panel>
    );
}

function Reactivate({ order, onChanged }: Props) {
    const { busy, error, run } = useAction(onChanged);
    return (
        <Panel
            title="Заказ на паузе"
            text="Оплата не поступила вовремя. Возобновите заказ, чтобы продолжить."
        >
            {error && <p className="mb-4 text-sm text-danger">{error}</p>}
            <button
                className="btn"
                disabled={busy}
                onClick={() => run(() => ordersApi.reactivate(order.id))}
            >
                Возобновить заказ
            </button>
        </Panel>
    );
}

function Review({ order, onChanged }: Props) {
    const { busy, error, run } = useAction(onChanged);
    const [reason, setReason] = useState("");
    const [rejecting, setRejecting] = useState(false);
    const ready =
        [...order.deliveries].reverse().find((d) => d.status === "READY_FOR_BUSINESS") ??
        order.deliveries.at(-1);

    const download = () =>
        run(async () => {
            if (!ready) return;
            const { url } = await deliveriesApi.download(ready.id);
            window.open(url, "_blank", "noopener");
        });

    return (
        <Panel
            title="Примите работу"
            text="Скачайте результат, проверьте и примите. Если что-то не так, верните на доработку."
        >
            {ready && (
                <div className="mb-5 rounded-xl border border-white/8 bg-white/3 p-4 text-sm">
                    <p className="font-medium">{ready.fileName}</p>
                    {ready.comment && <p className="mt-2 text-white/60">{ready.comment}</p>}
                    <button className="btn-outline mt-4" onClick={download} disabled={busy}>
                        <DownloadSimple size={18} /> Скачать
                    </button>
                </div>
            )}

            {rejecting ? (
                <div className="space-y-3">
                    <textarea
                        className="field resize-none"
                        rows={3}
                        maxLength={5000}
                        placeholder="Что нужно исправить? (минимум 10 символов)"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                    />
                    <p className="text-xs text-white/35">
                        Первый возврат уходит исполнителю на доработку. Повторный — на рассмотрение
                        администратору.
                    </p>
                    <div className="flex gap-3">
                        <button
                            className="btn"
                            disabled={busy || reason.trim().length < 10}
                            onClick={() => run(() => deliveriesApi.reject(order.id, reason.trim()))}
                        >
                            Вернуть на доработку
                        </button>
                        <button className="btn-outline" onClick={() => setRejecting(false)}>
                            Отмена
                        </button>
                    </div>
                </div>
            ) : (
                <div className="flex flex-wrap gap-3">
                    <button
                        className="btn"
                        disabled={busy}
                        onClick={() => run(() => deliveriesApi.accept(order.id))}
                    >
                        Принять работу
                    </button>
                    <button className="btn-outline" onClick={() => setRejecting(true)}>
                        Вернуть на доработку
                    </button>
                </div>
            )}
            {error && <p className="mt-4 text-sm text-danger">{error}</p>}
        </Panel>
    );
}
