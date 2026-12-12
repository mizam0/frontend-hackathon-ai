"use client";

import { useState } from "react";

import { disciplineApi } from "@/api/specialist";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";
import { errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format";

export default function DisciplineTab() {
    const { data, loading, error, reload } = useLoad(disciplineApi.get);
    const [text, setText] = useState("");
    const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
    const [busy, setBusy] = useState(false);

    if (loading && !data) return <Spinner />;
    if (error || !data) return <p className="text-danger">{error || "Не удалось загрузить"}</p>;

    const canAppeal = data.isBanned && (!data.nextAppealAt || new Date(data.nextAppealAt) <= new Date());

    const appeal = async () => {
        setBusy(true);
        setMsg(null);
        try {
            await disciplineApi.appeal(text.trim());
            setText("");
            setMsg({ ok: true, text: "Апелляция отправлена. Мы рассмотрим её в ближайшее время." });
            await reload();
        } catch (e) {
            setMsg({ ok: false, text: errorMessage(e) });
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="card p-6">
                <p className="font-semibold">Правила</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                    <li>• {data.skipsPerWarn} пропуска или отказа от заказов = 1 предупреждение.</li>
                    <li>• Предупреждение действует 90 дней.</li>
                    <li>• 3 активных предупреждения = блокировка.</li>
                </ul>
                <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/8 bg-white/3 p-4">
                        <p className="text-xs text-white/40">Пропуски</p>
                        <p className="mt-1 text-2xl font-semibold">
                            {data.skipCounter} / {data.skipsPerWarn}
                        </p>
                    </div>
                    <div className="rounded-xl border border-white/8 bg-white/3 p-4">
                        <p className="text-xs text-white/40">Предупреждения</p>
                        <p className="mt-1 text-2xl font-semibold">{data.warns.length} / 3</p>
                    </div>
                </div>
            </div>

            {data.warns.length > 0 && (
                <div className="card p-6">
                    <p className="font-semibold">Активные предупреждения</p>
                    <ul className="mt-4 divide-y divide-white/8">
                        {data.warns.map((w, i) => (
                            <li key={i} className="py-3 text-sm">
                                <p>{w.note || "Предупреждение"}</p>
                                <p className="mt-1 text-xs text-white/35">
                                    {formatDate(w.createdAt)} · действует до {formatDate(w.expiresAt)}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {data.isBanned && (
                <div className="rounded-2xl border border-danger/30 bg-danger/10 p-6">
                    <p className="font-semibold text-danger">Аккаунт заблокирован</p>
                    {canAppeal ? (
                        <>
                            <p className="mt-2 text-sm text-white/60">
                                Опишите, почему блокировку стоит снять. Минимум 20 символов.
                            </p>
                            <textarea
                                className="field mt-4 resize-none"
                                rows={4}
                                maxLength={5000}
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                            />
                            {msg && (
                                <p className={`mt-2 text-sm ${msg.ok ? "text-accent" : "text-danger"}`}>{msg.text}</p>
                            )}
                            <button className="btn mt-4" disabled={busy || text.trim().length < 20} onClick={appeal}>
                                {busy ? "Отправляем…" : "Подать апелляцию"}
                            </button>
                        </>
                    ) : (
                        <p className="mt-2 text-sm text-white/60">
                            {data.nextAppealAt
                                ? `Следующую апелляцию можно подать ${formatDate(data.nextAppealAt)}.`
                                : "Апелляция уже на рассмотрении."}
                        </p>
                    )}
                </div>
            )}

            {!data.isBanned && data.warns.length === 0 && (
                <p className="text-sm text-muted">Замечаний нет. Так держать.</p>
            )}
        </div>
    );
}
