"use client";

import { CheckCircle, Clock, XCircle } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";

import { verificationApi } from "@/api/specialist";
import { useAuth } from "@/components/providers/AuthProvider";
import PhoneInput from "@/components/ui/PhoneInput";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";
import { useTouched } from "@/hooks/useTouched";
import { errorMessage } from "@/lib/api";
import {
    cleanName,
    cleanText,
    digitsError,
    digitsOnly,
    formatPhone,
    fullNameError,
    nameError,
    normalizePhone,
    phoneError,
} from "@/lib/validation";
import type { LegalForm, VerificationForm } from "@/types/verification";

const FORMS: { value: LegalForm; label: string }[] = [
    { value: "SELF_EMPLOYED", label: "Самозанятый" },
    { value: "SOLE_PROPRIETOR", label: "ИП" },
    { value: "LLC", label: "ООО" },
    { value: "JSC", label: "АО" },
];

type Field = {
    key: keyof VerificationForm;
    label: string;
    placeholder?: string;
    kind: "text" | "fullName" | "digits" | "phone";
    len?: number;
    max?: number;
    min?: number;
};

const BANK: Field[] = [
    { key: "bankName", label: "Банк", kind: "text", min: 2, max: 200 },
    { key: "bik", label: "БИК", kind: "digits", len: 9, placeholder: "9 цифр" },
    { key: "accountNumber", label: "Расчётный счёт", kind: "digits", len: 20, placeholder: "20 цифр" },
    { key: "corrAccount", label: "Корр. счёт", kind: "digits", len: 20, placeholder: "20 цифр" },
];

const ORG: Field[] = [
    { key: "companyName", label: "Название организации", kind: "text", min: 2, max: 300 },
    { key: "inn", label: "ИНН", kind: "digits", len: 10, placeholder: "10 цифр" },
    { key: "kpp", label: "КПП", kind: "digits", len: 9, placeholder: "9 цифр" },
    { key: "ogrn", label: "ОГРН", kind: "digits", len: 13, placeholder: "13 цифр" },
    { key: "legalAddress", label: "Юридический адрес", kind: "text", min: 5, max: 500 },
    ...BANK,
];

const FIELDS: Record<LegalForm, Field[]> = {
    SELF_EMPLOYED: [
        { key: "fullName", label: "ФИО", kind: "fullName", max: 200, placeholder: "Иванов Иван Иванович" },
        { key: "inn", label: "ИНН", kind: "digits", len: 12, placeholder: "12 цифр" },
        { key: "phoneForPayout", label: "Телефон для выплат", kind: "phone" },
    ],
    SOLE_PROPRIETOR: [
        { key: "fullName", label: "ФИО", kind: "fullName", max: 200, placeholder: "Иванов Иван Иванович" },
        { key: "inn", label: "ИНН", kind: "digits", len: 12, placeholder: "12 цифр" },
        { key: "ogrn", label: "ОГРНИП", kind: "digits", len: 15, placeholder: "15 цифр" },
        { key: "legalAddress", label: "Юридический адрес", kind: "text", min: 5, max: 500 },
        ...BANK,
    ],
    LLC: ORG,
    JSC: ORG,
};

const sanitize = (f: Field, v: string) => {
    if (f.kind === "digits") return digitsOnly(v, f.len ?? 20);
    if (f.kind === "phone") return formatPhone(v);
    if (f.kind === "fullName") return cleanName(v).slice(0, f.max);
    return cleanText(v).slice(0, f.max);
};

const fieldError = (f: Field, v: string) => {
    if (f.kind === "digits") return f.key === "corrAccount" && !v ? null : digitsError(v, f.len ?? 0, f.label);
    if (f.kind === "phone") return phoneError(v, true);
    if (f.kind === "fullName") return fullNameError(v);
    return nameError(v, f.label, f.min ?? 2);
};

const toPayload = (form: VerificationForm): VerificationForm => {
    const out: Record<string, string> = { legalForm: form.legalForm };
    for (const f of FIELDS[form.legalForm]) {
        const raw = ((form[f.key] as string | undefined) ?? "").trim();
        if (!raw) continue;
        out[f.key] = f.kind === "phone" ? normalizePhone(raw) : raw;
    }
    return out as VerificationForm;
};

export default function VerificationTab() {
    const { isVerified, openVerify, reload } = useAuth();
    const { data, loading, error, reload: refetch } = useLoad(verificationApi.get, [isVerified]);
    const [form, setForm] = useState<VerificationForm>({ legalForm: "SELF_EMPLOYED" });
    const [err, setErr] = useState("");
    const [busy, setBusy] = useState(false);
    const [editing, setEditing] = useState(false);
    const touched = useTouched();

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

    const fields = FIELDS[form.legalForm];
    const errors = Object.fromEntries(
        fields.map((f) => [f.key, fieldError(f, ((form[f.key] as string | undefined) ?? "").trim())]),
    );
    const hasErrors = Object.values(errors).some(Boolean);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        touched.submit();
        if (hasErrors) {
            setErr("Проверьте поля, отмеченные красным");
            return;
        }
        setBusy(true);
        setErr("");
        try {
            await verificationApi.submit(toPayload(form));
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
                <form onSubmit={submit} noValidate className="card max-w-2xl space-y-5 p-6 sm:p-8">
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
                        {fields.map((f) => {
                            const value = (form[f.key] as string | undefined) ?? "";
                            const error = touched.show(f.key) ? errors[f.key] : null;
                            const props = {
                                className: `field ${error ? "border-danger!" : ""}`,
                                required: f.key !== "corrAccount",
                                "aria-invalid": !!error,
                                value,
                                onBlur: () => {
                                    touched.touch(f.key);
                                    setForm((s) => ({ ...s, [f.key]: value.trim() }));
                                },
                            };
                            const set = (v: string) => setForm((s) => ({ ...s, [f.key]: sanitize(f, v) }));
                            return (
                                <label key={f.key} className={f.key === "legalAddress" ? "block sm:col-span-2" : "block"}>
                                    <span className="mb-2 block text-sm text-white/60">{f.label}</span>
                                    {f.kind === "phone" ? (
                                        <PhoneInput {...props} onChange={set} />
                                    ) : (
                                        <input
                                            {...props}
                                            placeholder={f.placeholder}
                                            maxLength={f.len ?? f.max}
                                            inputMode={f.kind === "digits" ? "numeric" : undefined}
                                            autoComplete="off"
                                            onChange={(e) => set(e.target.value)}
                                        />
                                    )}
                                    {error && <span className="mt-1.5 block text-xs text-danger">{error}</span>}
                                </label>
                            );
                        })}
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
