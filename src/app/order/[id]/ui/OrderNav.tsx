"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import Link from "next/link";

import { formatDate } from "@/lib/format";
import { ORDER_STATUS } from "@/lib/order-status";
import type { OrderListItem } from "@/types/order";

export default function OrderNav({ orders, currentId }: { orders: OrderListItem[]; currentId: string }) {
    if (orders.length < 2) return null;

    const sorted = [...orders].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    const i = sorted.findIndex((o) => o.id === currentId);
    const newer = i > 0 ? sorted[i - 1] : null;
    const older = i >= 0 && i < sorted.length - 1 ? sorted[i + 1] : null;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
                {older ? (
                    <Link href={`/order/${older.id}`} className="flex items-center gap-1 text-white/50 transition hover:text-white">
                        <CaretLeft size={16} /> Более старый
                    </Link>
                ) : (
                    <span />
                )}
                <span className="text-xs text-white/30">
                    {i + 1 > 0 ? sorted.length - i : "–"} из {sorted.length}
                </span>
                {newer ? (
                    <Link href={`/order/${newer.id}`} className="flex items-center gap-1 text-white/50 transition hover:text-white">
                        Более новый <CaretRight size={16} />
                    </Link>
                ) : (
                    <span />
                )}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
                {sorted.map((o) => (
                    <Link
                        key={o.id}
                        href={`/order/${o.id}`}
                        aria-current={o.id === currentId ? "page" : undefined}
                        className={`shrink-0 rounded-xl border px-4 py-2.5 text-xs transition ${
                            o.id === currentId
                                ? "border-accent/50 bg-accent/10"
                                : "border-white/10 hover:border-white/25"
                        }`}
                    >
                        <p className="max-w-40 truncate font-medium">{o.title ?? "Без названия"}</p>
                        <p className="mt-0.5 text-white/40">
                            {formatDate(o.createdAt)} · {ORDER_STATUS[o.status].label}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
