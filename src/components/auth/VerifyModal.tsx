"use client";

import { EnvelopeSimple, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";

import { authApi } from "@/api/auth";
import { useAuth } from "@/components/providers/AuthProvider";
import { errorMessage } from "@/lib/api";
import { digitsOnly } from "@/lib/validation";

export default function VerifyModal() {
    const { user, verifyOpen, closeVerify, reload } = useAuth();
    const [code, setCode] = useState("");
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        if (!verifyOpen || !user || sent) return;
        setSent(true);
        authApi.requestCode(user.email).catch((e) => setError(errorMessage(e)));
    }, [verifyOpen, user, sent]);

    useEffect(() => {
        if (!verifyOpen) {
            setCode("");
            setError("");
            setSent(false);
        }
    }, [verifyOpen]);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setBusy(true);
        setError("");
        try {
            await authApi.verifyCode(user.email, code);
            await reload();
            closeVerify();
        } catch (err) {
            setError(errorMessage(err, "Неверный код"));
        } finally {
            setBusy(false);
        }
    };

    const resend = () => {
        if (!user) return;
        setError("");
        authApi.requestCode(user.email).catch((e) => setError(errorMessage(e)));
    };

    return (
        <AnimatePresence>
            {verifyOpen && user && (
                <motion.div
                    className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeVerify}
                >
                    <motion.form
                        onSubmit={submit}
                        onClick={(e) => e.stopPropagation()}
                        initial={{ y: 24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 24, opacity: 0 }}
                        className="card relative w-full max-w-md p-8"
                    >
                        <button
                            type="button"
                            onClick={closeVerify}
                            aria-label="Закрыть"
                            className="absolute top-4 right-4 text-white/40 transition hover:text-white"
                        >
                            <X size={20} />
                        </button>

                        <EnvelopeSimple size={32} className="text-accent" weight="duotone" />
                        <h2 className="mt-4 text-2xl font-bold">Подтвердите почту</h2>
                        <p className="mt-2 text-sm text-muted">
                            Мы отправили 6-значный код на <span className="text-white">{user.email}</span>. Он нужен,
                            чтобы продолжить.
                        </p>

                        <input
                            className="field mt-6 text-center text-2xl tracking-[0.5em]"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={6}
                            autoFocus
                            placeholder="000000"
                            value={code}
                            onChange={(e) => setCode(digitsOnly(e.target.value, 6))}
                        />

                        {error && <p className="mt-3 text-sm text-danger">{error}</p>}

                        <button className="btn mt-6 w-full" disabled={busy || code.length !== 6}>
                            {busy ? "Проверяем…" : "Подтвердить"}
                        </button>
                        <button
                            type="button"
                            onClick={resend}
                            className="mt-3 w-full text-sm text-muted transition hover:text-white"
                        >
                            Отправить код ещё раз
                        </button>
                    </motion.form>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
