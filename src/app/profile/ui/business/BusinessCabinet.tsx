"use client";

import { CaretDown, EnvelopeSimple, Plus } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import { ordersApi } from "@/api/orders";
import { useAuth } from "@/components/providers/AuthProvider";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";
import { isFinished } from "@/lib/order-status";

import ProfileForm from "../ProfileForm";
import { ActiveOrderCard, CompletedRow, EmptyOrderCard } from "./OrderCards";
import PaymentAlert from "./PaymentAlert";

export default function BusinessCabinet() {
    const { user, isVerified, openVerify } = useAuth();
    const [tab, setTab] = useState<"orders" | "profile">("orders");

    return (
        <main className="mx-auto max-w-5xl px-6 py-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="eyebrow">Кабинет бизнеса</p>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                        {user?.businessProfile?.companyName || user?.name || "Ваши заказы"}
                    </h1>
                </div>
                <Link href="/brief/business" className="btn">
                    <Plus size={18} weight="bold" /> Новая задача
                </Link>
            </div>

            <div className="mt-8 flex gap-1 border-b border-white/10">
                {(
                    [
                        ["orders", "Заказы"],
                        ["profile", "Профиль"],
                    ] as const
                ).map(([k, l]) => (
                    <button
                        key={k}
                        onClick={() => setTab(k)}
                        className={`-mb-px cursor-pointer border-b-2 px-4 py-3 text-sm font-medium transition ${
                            tab === k ? "border-accent text-white" : "border-transparent text-white/40 hover:text-white"
                        }`}
                    >
                        {l}
                    </button>
                ))}
            </div>

            <div className="mt-8">
                {tab === "profile" ? (
                    <ProfileForm />
                ) : isVerified ? (
                    <Orders />
                ) : (
                    <div className="card flex flex-col items-start gap-4 p-8">
                        <EnvelopeSimple size={32} weight="duotone" className="text-accent" />
                        <h2 className="text-xl font-semibold">Подтвердите почту, чтобы увидеть заказы</h2>
                        <p className="max-w-lg text-sm text-muted">
                            Бриф уже сохранён. Чтобы выбрать решение, оплатить и следить за заказом, подтвердите почту
                            кодом из письма.
                        </p>
                        <button className="btn" onClick={openVerify}>
                            Ввести код
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}

function Orders() {
    const { data, loading, error, reload } = useLoad(ordersApi.list);
    const [showDone, setShowDone] = useState(false);

    if (loading && !data) return <Spinner />;
    if (error)
        return (
            <div className="card p-6">
                <p className="text-danger">{error}</p>
                <button className="btn-outline mt-4" onClick={reload}>
                    Повторить
                </button>
            </div>
        );

    const orders = [...(data ?? [])].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    const active = orders.filter((o) => !isFinished(o.status));
    const done = orders.filter((o) => isFinished(o.status));
    const needPay = active.find((o) => o.status === "AWAITING_PAYMENT" || o.status === "PAYMENT_OVERDUE");

    return (
        <div className="space-y-6">
            {needPay && <PaymentAlert order={needPay} />}

            {active.length === 0 ? (
                <EmptyOrderCard />
            ) : (
                active.map((o) => <ActiveOrderCard key={o.id} order={o} />)
            )}

            {done.length > 0 && (
                <div>
                    <button
                        onClick={() => setShowDone((v) => !v)}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 px-5 py-4 text-left transition hover:bg-white/3"
                    >
                        <span className="font-medium">Завершённые заказы ({done.length})</span>
                        <CaretDown size={18} className={`transition ${showDone ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                        {showDone && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="space-y-2 pt-3">
                                    {done.map((o) => (
                                        <CompletedRow key={o.id} order={o} />
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
