"use client";

import { CaretDown, EnvelopeSimple, Gauge, ListChecks, ShieldCheck, Warning } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { assignmentsApi } from "@/api/specialist";
import { usersApi } from "@/api/users";
import { useAuth } from "@/components/providers/AuthProvider";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";
import { errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { isFinished, SPECIALIST_ORDER_STATUS, TONE_CLASS } from "@/lib/order-status";
import type { Assignment } from "@/types/assignment";
import type { VerificationStatus } from "@/types/verification";

const VERIFY_LABEL: Record<VerificationStatus, string> = {
    NONE: "Не подана",
    PENDING: "На проверке",
    APPROVED: "Подтверждена",
    REJECTED: "Отклонена",
};

export default function OverviewTab({ goTo }: { goTo: (tab: "verification" | "discipline" | "assignments") => void }) {
    const { user, isVerified, openVerify, reload } = useAuth();
    const { data: coef, loading } = useLoad(() => usersApi.coefficient(), [isVerified]);
    const { data: assignments } = useLoad<Assignment[]>(
        () => (isVerified ? assignmentsApi.list() : Promise.resolve([])),
        [isVerified],
    );
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [showSkills, setShowSkills] = useState(false);

    const sp = user?.specialistProfile;
    if (!sp) return <Spinner />;

    const current = (assignments ?? []).filter(
        (a) => ["OFFERED", "ACCEPTED", "DISPUTING"].includes(a.status) && !isFinished(a.order.status),
    );

    const approved = sp.verificationStatus === "APPROVED";
    const canToggle = approved && !sp.isBanned;

    const toggle = async () => {
        setBusy(true);
        setError("");
        try {
            await usersApi.setAvailability(!sp.isAvailable);
            await reload();
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="space-y-6">
            {!isVerified && (
                <Banner
                    icon={<EnvelopeSimple size={24} />}
                    title="Подтвердите почту"
                    text="Без этого нельзя принимать задания и отправлять реквизиты."
                    action="Ввести код"
                    onClick={openVerify}
                />
            )}
            {isVerified && !approved && (
                <Banner
                    icon={<ShieldCheck size={24} />}
                    title={`Верификация: ${VERIFY_LABEL[sp.verificationStatus].toLowerCase()}`}
                    text="Заказы доступны только после одобрения реквизитов."
                    action="Открыть"
                    onClick={() => goTo("verification")}
                />
            )}
            {sp.isBanned && (
                <Banner
                    tone="danger"
                    icon={<Warning size={24} />}
                    title="Аккаунт заблокирован"
                    text="Вы можете подать апелляцию во вкладке «Дисциплина»."
                    action="Перейти"
                    onClick={() => goTo("discipline")}
                />
            )}

            {current.map((a) => {
                const s = a.status === "OFFERED" ? null : SPECIALIST_ORDER_STATUS[a.order.status];
                return (
                    <div key={a.id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                        <div className="min-w-0 flex-1">
                            <p className="text-xs text-white/40">
                                {a.status === "OFFERED" ? "Новое предложение" : "Текущий заказ"}
                            </p>
                            <p className="mt-1 truncate font-semibold">{a.order.title ?? "Заказ"}</p>
                            {s && <p className="mt-1 text-sm text-white/60">{s.hint}</p>}
                        </div>
                        {s && (
                            <span className={`rounded-full border px-3 py-1 text-xs font-medium ${TONE_CLASS[s.tone]}`}>
                                {s.label}
                            </span>
                        )}
                        <button className="btn-outline shrink-0" onClick={() => goTo("assignments")}>
                            Открыть
                        </button>
                    </div>
                );
            })}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Stat icon={<Gauge size={20} />} label="Коэффициент" value={sp.coefficient.toFixed(2)} />
                <Stat icon={<ListChecks size={20} />} label="Выполнено" value={String(sp.completedOrders)} />
                <Stat icon={<Warning size={20} />} label="Пропуски" value={`${sp.skipCounter} / 3`} />
                <Stat icon={<ShieldCheck size={20} />} label="Верификация" value={VERIFY_LABEL[sp.verificationStatus]} />
            </div>

            <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                    <p className="font-semibold">Принимаю заказы</p>
                    <p className="mt-1 text-sm text-muted">
                        {canToggle
                            ? "Когда включено, вам приходят предложения по вашим навыкам."
                            : "Доступно после одобрения верификации и если нет блокировки."}
                    </p>
                    {error && <p className="mt-2 text-sm text-danger">{error}</p>}
                </div>
                <button
                    role="switch"
                    aria-checked={sp.isAvailable}
                    disabled={!canToggle || busy}
                    onClick={toggle}
                    className={`relative h-7 w-12 cursor-pointer rounded-full transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        sp.isAvailable ? "bg-accent" : "bg-white/15"
                    }`}
                >
                    <span
                        className={`absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all ${
                            sp.isAvailable ? "left-5.5" : "left-0.5"
                        }`}
                    />
                </button>
            </div>

            {!!sp.skills?.length && (
                <div className="card overflow-hidden">
                    <button
                        onClick={() => setShowSkills((v) => !v)}
                        aria-expanded={showSkills}
                        className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left transition hover:bg-white/3"
                    >
                        <span className="font-semibold">
                            Навыки <span className="ml-1 font-normal text-white/40">({sp.skills.length})</span>
                        </span>
                        <CaretDown size={18} className={`transition ${showSkills ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                        {showSkills && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="flex flex-wrap gap-2 px-6 pb-6">
                                    {sp.skills.map(({ skill, level }) => (
                                        <span
                                            key={skill.id}
                                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm"
                                        >
                                            {skill.name}
                                            <span className="ml-2 text-accent">{"●".repeat(level)}</span>
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            <div className="card p-6">
                <p className="font-semibold">История коэффициента</p>
                {loading && !coef ? (
                    <Spinner />
                ) : !coef?.history.length ? (
                    <p className="mt-3 text-sm text-muted">Пока пусто. Коэффициент меняется после завершения заказов.</p>
                ) : (
                    <ul className="mt-4 divide-y divide-white/8">
                        {coef.history.map((h, i) => (
                            <li key={i} className="flex items-center justify-between gap-4 py-3 text-sm">
                                <div className="min-w-0">
                                    <p className="truncate">{h.reason}</p>
                                    <p className="mt-0.5 text-xs text-white/35">{formatDate(h.createdAt)}</p>
                                </div>
                                <span className={h.delta >= 0 ? "text-accent" : "text-danger"}>
                                    {h.delta >= 0 ? "+" : ""}
                                    {h.delta.toFixed(2)}
                                    <span className="ml-2 text-xs text-white/35">→ {h.after.toFixed(2)}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="card p-5">
            <div className="flex items-center gap-2 text-xs text-white/40">
                {icon}
                {label}
            </div>
            <p className="mt-3 text-2xl font-semibold">{value}</p>
        </div>
    );
}

function Banner({
    icon,
    title,
    text,
    action,
    onClick,
    tone = "warning",
}: {
    icon: React.ReactNode;
    title: string;
    text: string;
    action: string;
    onClick: () => void;
    tone?: "warning" | "danger";
}) {
    const cls = tone === "danger" ? "border-danger/30 bg-danger/10 text-danger" : "border-warning/30 bg-warning/10 text-warning";
    return (
        <div className={`flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${cls}`}>
            {icon}
            <div className="flex-1 text-foreground">
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-white/60">{text}</p>
            </div>
            <button className="btn-outline shrink-0" onClick={onClick}>
                {action}
            </button>
        </div>
    );
}
