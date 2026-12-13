"use client";

import { useState, type FormEvent } from "react";

import { authApi } from "@/api/auth";
import { useAuth } from "@/components/providers/AuthProvider";
import { errorMessage } from "@/lib/api";

const MIN = 8;
const MAX = 72;

export default function PasswordForm() {
    const { user, reload } = useAuth();
    const [current, setCurrent] = useState("");
    const [next, setNext] = useState("");
    const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
    const [busy, setBusy] = useState(false);

    if (!user) return null;
    const hasPassword = !!user.hasPassword;

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (next.length < MIN) {
            setMsg({ ok: false, text: `Пароль минимум ${MIN} символов` });
            return;
        }
        setBusy(true);
        setMsg(null);
        try {
            await authApi.setPassword(next, hasPassword ? current : undefined);
            await reload();
            setCurrent("");
            setNext("");
            setMsg({ ok: true, text: hasPassword ? "Пароль изменён" : "Пароль установлен" });
        } catch (err) {
            setMsg({ ok: false, text: errorMessage(err) });
        } finally {
            setBusy(false);
        }
    };

    return (
        <form onSubmit={submit} noValidate className="card mt-6 max-w-2xl space-y-5 p-6 sm:p-8">
            <div>
                <h2 className="text-lg font-semibold">
                    {hasPassword ? "Смена пароля" : "Пароль для входа"}
                </h2>
                <p className="mt-1 text-sm text-muted">
                    {hasPassword
                        ? "Чтобы сменить пароль, введите текущий и новый."
                        : "Пароль необязателен: войти всегда можно по коду из письма."}
                </p>
            </div>

            {hasPassword && (
                <label className="block">
                    <span className="mb-2 block text-sm text-white/60">Старый пароль</span>
                    <input
                        className="field"
                        type="password"
                        autoComplete="current-password"
                        maxLength={MAX}
                        value={current}
                        onChange={(e) => setCurrent(e.target.value)}
                    />
                </label>
            )}

            <label className="block">
                <span className="mb-2 block text-sm text-white/60">
                    {hasPassword ? "Новый пароль" : "Пароль"}
                </span>
                <input
                    className="field"
                    type="password"
                    autoComplete="new-password"
                    minLength={MIN}
                    maxLength={MAX}
                    placeholder={`Минимум ${MIN} символов`}
                    value={next}
                    onChange={(e) => setNext(e.target.value)}
                />
            </label>

            {msg && (
                <p className={`text-sm ${msg.ok ? "text-accent" : "text-danger"}`}>{msg.text}</p>
            )}
            <button
                className="btn w-full sm:w-auto"
                disabled={busy || !next || (hasPassword && !current)}
            >
                {busy ? "Сохраняем…" : hasPassword ? "Сменить пароль" : "Установить пароль"}
            </button>
        </form>
    );
}
