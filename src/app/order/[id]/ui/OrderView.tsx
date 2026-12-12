"use client";

import { ArrowLeft, CalendarBlank, Coins, GraduationCap, UserCircle, Wallet } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { ordersApi } from "@/api/orders";
import RequireAuth from "@/components/auth/RequireAuth";
import { useAuth } from "@/components/providers/AuthProvider";
import Spinner from "@/components/ui/Spinner";
import StatusPill from "@/components/ui/StatusPill";
import Stepper from "@/components/ui/Stepper";
import { useLoad } from "@/hooks/useLoad";
import { formatDate, formatMoney, toNumber } from "@/lib/format";
import { ORDER_STATUS, isFinished, stageIndex } from "@/lib/order-status";

import OrderActions from "./OrderActions";
import OrderNav from "./OrderNav";
import Timeline from "./Timeline";

export default function OrderView({ id }: { id: string }) {
    return (
        <RequireAuth roles={["BUSINESS"]}>
            <Content id={id} />
        </RequireAuth>
    );
}

function Content({ id }: { id: string }) {
    const router = useRouter();
    const { isVerified, openVerify } = useAuth();

    const order = useLoad(() => ordersApi.byId(id), [id, isVerified]);
    const list = useLoad(ordersApi.list, [isVerified]);

    useEffect(() => {
        if (!isVerified) openVerify();
    }, [isVerified, openVerify]);

    useEffect(() => {
        if (order.error && /не найден/i.test(order.error)) router.replace("/forbidden");
    }, [order.error, router]);

    const reloadAll = () => {
        order.reload();
        list.reload();
    };

    if (!isVerified) {
        return (
            <main className="mx-auto max-w-3xl px-6 py-16">
                <div className="card flex flex-col items-start gap-4 p-8">
                    <h1 className="text-xl font-semibold">Подтвердите почту, чтобы открыть заказ</h1>
                    <button className="btn" onClick={openVerify}>
                        Ввести код
                    </button>
                </div>
            </main>
        );
    }

    if (order.loading && !order.data) return <Spinner full />;

    if (!order.data) {
        return (
            <main className="mx-auto max-w-3xl px-6 py-16">
                <p className="text-danger">{order.error || "Не удалось загрузить заказ"}</p>
                <button className="btn-outline mt-4" onClick={order.reload}>
                    Повторить
                </button>
            </main>
        );
    }

    const o = order.data;
    const meta = ORDER_STATUS[o.status];
    const finished = isFinished(o.status);
    const total = toNumber(o.price) + toNumber(o.trainingSurcharge);

    return (
        <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
            <div>
                <Link
                    href="/profile"
                    className="inline-flex items-center gap-2 text-sm text-white/40 transition hover:text-white"
                >
                    <ArrowLeft size={16} /> К заказам
                </Link>

                <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                        <StatusPill status={o.status} />
                        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                            {o.title ?? "Заказ в работе"}
                        </h1>
                        <p className="mt-3 max-w-2xl text-muted">{meta.hint}</p>
                    </div>
                </div>
            </div>

            <OrderNav orders={list.data ?? []} currentId={o.id} />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Metric icon={<Wallet size={18} />} label="Стоимость" value={formatMoney(total || null)} />
                <Metric
                    icon={<CalendarBlank size={18} />}
                    label={o.completedAt ? "Завершён" : "Срок сдачи"}
                    value={formatDate(o.completedAt ?? o.deadlineAt)}
                />
                <Metric
                    icon={<UserCircle size={18} />}
                    label="Исполнитель"
                    value={o.specialist?.displayName ?? "Подбираем"}
                />
                <Metric
                    icon={<GraduationCap size={18} />}
                    label="Обучение"
                    value={o.needTraining ? "Включено" : "Не требуется"}
                />
            </div>

            {!finished && (
                <div className="card p-6">
                    <Stepper current={stageIndex(o.status)} />
                </div>
            )}

            {o.status === "COMPLETED" && (
                <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
                    <p className="font-semibold text-accent">Заказ успешно завершён</p>
                    <p className="mt-1 text-sm text-white/60">
                        Исполнитель: {o.specialist?.displayName ?? "—"}. Дата завершения: {formatDate(o.completedAt)}.
                    </p>
                </div>
            )}

            {!!o.lateCompensation && toNumber(o.lateCompensation) > 0 && (
                <div className="flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning/10 p-5">
                    <Coins size={24} className="shrink-0 text-warning" />
                    <div className="text-sm">
                        <p className="font-semibold text-warning">
                            Компенсация за просрочку: {formatMoney(o.lateCompensation)}
                        </p>
                        <p className="mt-1 text-white/60">
                            {o.compensationPaid ? "Компенсация уже выплачена." : "Будет начислена после завершения заказа."}
                        </p>
                    </div>
                </div>
            )}

            <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
                <div className="space-y-6">
                    <OrderActions order={o} onChanged={reloadAll} />

                    {o.technicalSpec && (
                        <section className="card p-6 sm:p-8">
                            <h2 className="text-xl font-semibold">Техническое задание</h2>
                            <p className="mt-4 text-sm leading-7 whitespace-pre-line text-white/70">{o.technicalSpec}</p>
                            {o.skillSlugs.length > 0 && (
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {o.skillSlugs.map((s) => (
                                        <span
                                            key={s}
                                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </section>
                    )}
                </div>

                <aside className="space-y-6">
                    <section className="card p-6">
                        <h2 className="text-lg font-semibold">История</h2>
                        <div className="mt-5">
                            <Timeline events={o.events} />
                        </div>
                    </section>

                    {o.specialist && (
                        <section className="card p-6">
                            <h2 className="text-lg font-semibold">Исполнитель</h2>
                            <div className="mt-4 flex items-center gap-3">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                                    <UserCircle size={26} />
                                </span>
                                <div>
                                    <p className="font-medium">{o.specialist.displayName}</p>
                                    <p className="text-xs text-white/40">
                                        Рейтинг {o.specialist.coefficient.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}
                </aside>
            </div>
        </main>
    );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="card p-5">
            <div className="flex items-center gap-2 text-xs text-white/40">
                {icon}
                {label}
            </div>
            <p className="mt-3 truncate text-lg font-semibold">{value}</p>
        </div>
    );
}
