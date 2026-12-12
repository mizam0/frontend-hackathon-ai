"use client";

import { ArrowRight, CalendarBlank, Plus, Wallet } from "@phosphor-icons/react";
import Link from "next/link";

import StatusPill from "@/components/ui/StatusPill";
import Stepper from "@/components/ui/Stepper";
import { formatDate, formatMoney } from "@/lib/format";
import { ORDER_STATUS, stageIndex } from "@/lib/order-status";
import type { OrderListItem } from "@/types/order";

export function ActiveOrderCard({ order }: { order: OrderListItem }) {
    return (
        <Link
            href={`/order/${order.id}`}
            className="card group block p-6 transition hover:border-accent/40 sm:p-8"
        >
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <StatusPill status={order.status} />
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                        {order.title ?? "Заказ без названия"}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm text-muted">{ORDER_STATUS[order.status].hint}</p>
                </div>
                <ArrowRight
                    size={22}
                    className="text-white/30 transition group-hover:translate-x-1 group-hover:text-accent"
                />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Metric icon={<CalendarBlank size={18} />} label="Срок" value={formatDate(order.deadlineAt)} />
                <Metric icon={<Wallet size={18} />} label="Бюджет" value={formatMoney(order.price)} />
            </div>

            <div className="mt-8">
                <Stepper current={stageIndex(order.status)} />
            </div>
        </Link>
    );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="rounded-xl border border-white/8 bg-white/3 p-4">
            <div className="flex items-center gap-2 text-xs text-white/40">
                {icon}
                {label}
            </div>
            <p className="mt-2 text-lg font-semibold">{value}</p>
        </div>
    );
}

export function EmptyOrderCard() {
    return (
        <Link
            href="/brief/business"
            className="group flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-white/15 p-8 text-center transition hover:border-accent/50 hover:bg-accent/3"
        >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-white/30 transition group-hover:bg-accent/10 group-hover:text-accent">
                <Plus size={32} weight="bold" />
            </span>
            <span className="text-sm text-white/40 transition group-hover:text-white/70">
                нажмите чтобы создать заказ
            </span>
        </Link>
    );
}

export function CompletedRow({ order }: { order: OrderListItem }) {
    return (
        <Link
            href={`/order/${order.id}`}
            className="flex items-center justify-between gap-4 rounded-xl border border-white/8 px-5 py-4 transition hover:border-white/20 hover:bg-white/3"
        >
            <div className="min-w-0">
                <p className="truncate font-medium">{order.title ?? "Заказ без названия"}</p>
                <p className="mt-1 text-xs text-white/40">{formatDate(order.createdAt)}</p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
                <span className="hidden text-sm text-white/60 sm:block">{formatMoney(order.price)}</span>
                <StatusPill status={order.status} />
            </div>
        </Link>
    );
}
