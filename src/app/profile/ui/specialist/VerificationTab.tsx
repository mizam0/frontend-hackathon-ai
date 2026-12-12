"use client";

import { CheckCircle, Clock, XCircle } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";

import { verificationApi } from "@/api/specialist";
import { useAuth } from "@/components/providers/AuthProvider";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";
import { errorMessage } from "@/lib/api";
import type { LegalForm, VerificationForm } from "@/types/verification";

const FORMS: { value: LegalForm; label: string }[] = [
    { value: "SELF_EMPLOYED", label: "Самозанятый" },
    { value: "SOLE_PROPRIETOR", label: "ИП" },
    { value: "LLC", label: "ООО" },
    { value: "JSC", label: "АО" },
];

type Field = { key: keyof VerificationForm; label: string; placeholder?: string };

const BANK: Field[] = [
    { key: "bankName", label: "Банк" },
    { key: "bik", label: "БИК", placeholder: "9 цифр" },
    { key: "accountNumber", label: "Расчётный счёт", placeholder: "20 цифр" },
    { key: "corrAccount", label: "Корр. счёт", placeholder: "20 цифр" },
];

const FIELDS: Record<LegalForm, Field[]> = {
    SELF_EMPLOYED: [
        { key: "fullName", label: "ФИО" },
        { key: "inn", label: "ИНН", placeholder: "12 цифр" },
        { key: "phoneForPayout", label: "Телефон для выплат", placeholder: "+79000000000" },
    ],
    SOLE_PROPRIETOR: [
        { key: "fullName", label: "ФИО" },
        { key: "inn", label: "ИНН", placeholder: "12 цифр" },
        { key: "ogrn", label: "ОГРНИП", placeholder: "15 цифр" },
        ...BANK,
    ],
    LLC: [
        { key: "companyName", label: "Название организации" },
        { key: "inn", label: "ИНН", placeholder: "10 цифр" },
        { key: "kpp", label: "КПП", placeholder: "9 цифр" },
        { key: "ogrn", label: "ОГРН", placeholder: "13 цифр" },
        { key: "legalAddress", label: "Юридический адрес" },
        ...BANK,
    ],
    JSC: [
        { key: "companyName", label: "Название организации" },
        { key: "inn", label: "ИНН", placeholder: "10 цифр" },
        { key: "kpp", label: "КПП", placeholder: "9 цифр" },
        { key: "ogrn", label: "ОГРН", placeholder: "13 цифр" },
        { key: "legalAddress", label: "Юридический адрес" },
        ...BANK,
    ],
};

export default function VerificationTab() {
    const { isVerified, openVerify, reload } = useAuth();
    const { data, loading, error, reload: refetch } = useLoad(verificationApi.get, [isVerified]);
    const [form, setForm] = useState<VerificationForm>({ legalForm: "SELF_EMPLOYED" });
    const [err, setErr] = useState("");
    const [busy, setBusy] = useState(false);
    const [editing, setEditing] = useState(false);

    if (!isVerified) {
        return (
            <div className="card flex flex-col items-start gap-4 p-8">
                <h2 className="text-xl font-semibold">Сначала подтвердите почту</h2>
                <p className="text-sm text-muted">Реквизиты можно отправить только после подтверждения.</p>
                <button className="btn" onClick={openVerify}>
                    Ввести код
                </button>
            </div>
        );
    }

    if (loading && !data) return <Spinner />;
    if (error || !data) return <p className="text-danger">{error || "Не удалось загрузить"}</p>;

    const status = data.verificationStatus;
    const showForm = status === "NONE" || (status === "REJECTED" && editing);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setErr("");
        try {
            await verificationApi.submit(form);
            setEditing(false);
            await Promise.all([refetch(), reload()]);
        } catch (e2) {
            setErr(errorMessage(e2));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="space-y-6">
            {status === "APPROVED" && (
                <Status
                    icon={<CheckCircle size={28} weight="duotone" className="text-accent" />}
                    title="Верификация пройдена"
                    text="Вы можете принимать заказы и получать выплаты."
                />
            )}
            {status === "PENDING" && (
                <Status
                    icon={<Clock size={28} weight="duotone" className="text-warning" />}
                    title="Реквизиты на проверке"
                    text="Обычно это занимает немного времени. Мы сообщим о результате."
                />
            )}
            {status === "REJECTED" && (
                <div className="rounded-2xl border border-danger/30 bg-danger/10 p-6">
                    <div className="flex items-center gap-3">
                        <XCircle size={28} weight="duotone" className="text-danger" />
                        <h2 className="text-xl font-semibold">Верификация отклонена</h2>
                    </div>
                    {data.verification?.rejectReason && (
                        <p className="mt-3 text-sm text-white/70">Причина: {data.verification.rejectReason}</p>
                    )}
                    {!editing && (
                        <button className="btn mt-5" onClick={() => setEditing(true)}>
                            Исправить и отправить снова
                        </button>
                    )}
                </div>
            )}

            {showForm && (
                <form onSubmit={submit} className="card max-w-2xl space-y-5 p-6 sm:p-8">
                    <p className="text-sm text-muted">
                        Мы работаем только с самозанятыми, ИП и юрлицами. Физлица не принимаются: выплатить им нельзя.
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {FORMS.map((f) => (
                            <button
                                key={f.value}
                                type="button"
                                onClick={() => setForm({ legalForm: f.value })}
                                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                                    form.legalForm === f.value
                                        ? "border-accent bg-accent/10 text-accent"
                                        : "border-white/10 text-white/60 hover:border-white/30"
                                }`}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {FIELDS[form.legalForm].map((f) => (
                            <label key={f.key} className="block">
                                <span className="mb-2 block text-sm text-white/60">{f.label}</span>
                                <input
                                    className="field"
                                    required
                                    placeholder={f.placeholder}
                                    value={(form[f.key] as string | undefined) ?? ""}
                                    onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value.trim() }))}
                                />
                            </label>
                        ))}
                    </div>

                    {err && <p className="text-sm text-danger">{err}</p>}
                    <button className="btn" disabled={busy}>
                        {busy ? "Отправляем…" : "Отправить на проверку"}
                    </button>
                </form>
            )}
        </div>
    );
}

function Status({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
    return (
        <div className="card flex items-start gap-4 p-6">
            {icon}
            <div>
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
        </div>
    );
}
