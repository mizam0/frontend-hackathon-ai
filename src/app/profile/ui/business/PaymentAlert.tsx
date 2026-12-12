"use client";

import { Warning } from "@phosphor-icons/react";
import Link from "next/link";

import { useCountdown } from "@/hooks/useCountdown";
import { formatDuration, formatMoney } from "@/lib/format";
import type { OrderListItem } from "@/types/order";

export default function PaymentAlert({ order }: { order: OrderListItem }) {
    const left = useCountdown(order.paymentDueAt);
    const overdue = order.status === "PAYMENT_OVERDUE";

    return (
        <div
            className={`flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${
                overdue ? "border-danger/30 bg-danger/10" : "border-warning/30 bg-warning/10"
            }`}
        >
            <Warning size={28} weight="duotone" className={overdue ? "text-danger" : "text-warning"} />
            <div className="flex-1">
                <p className="font-semibold">
                    {overdue ? "Оплата просрочена" : "Внесите оплату на эскроу"}: {formatMoney(order.price)}
                </p>
                <p className="mt-1 text-sm text-white/60">
                    {overdue
                        ? "Оплатите в льготный период, иначе заказ встанет на паузу."
                        : order.paymentDueAt
                          ? `Осталось ${formatDuration(left)}. Затем ещё 12 часов льготного периода.`
                          : "Исполнитель найден. Оплатите заказ, чтобы работа началась."}
                </p>
            </div>
            <Link href={`/order/${order.id}`} className="btn shrink-0">
                Перейти к оплате
            </Link>
        </div>
    );
}
