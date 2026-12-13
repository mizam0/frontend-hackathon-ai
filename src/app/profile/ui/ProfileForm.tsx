"use client";

import { useState, type FormEvent } from "react";

import { usersApi } from "@/api/users";
import { useAuth } from "@/components/providers/AuthProvider";
import CountHint from "@/components/ui/CountHint";
import PhoneInput from "@/components/ui/PhoneInput";
import { useTouched } from "@/hooks/useTouched";
import { errorMessage } from "@/lib/api";
import {
    cleanName,
    cleanText,
    formatPhone,
    nameError,
    normalizePhone,
    phoneError,
} from "@/lib/validation";

import PasswordForm from "./PasswordForm";

const ABOUT_MAX = 5000;

export default function ProfileForm() {
    const { user, reload } = useAuth();
    const [name, setName] = useState(user?.name ?? "");
    const [phone, setPhone] = useState(formatPhone(user?.phone ?? ""));
    const [about, setAbout] = useState(user?.about ?? "");
    const [company, setCompany] = useState(user?.businessProfile?.companyName ?? "");
    const [contact, setContact] = useState(user?.businessProfile?.contactInfo ?? "");
    const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
    const [busy, setBusy] = useState(false);
    const touched = useTouched();

    if (!user) return null;
    const isBusiness = user.role === "BUSINESS";

    const errors = {
        name: nameError(name, "Имя", 1),
        phone: phoneError(phone),
        company:
            isBusiness && company.trim() && company.trim().length < 2
                ? "Название: минимум 2 символа"
                : null,
        contact:
            isBusiness && contact.trim() && contact.trim().length < 3
                ? "Контакты: минимум 3 символа"
                : null,
    };
    const hasErrors = Object.values(errors).some(Boolean);
    const err = (k: keyof typeof errors) => (touched.show(k) ? errors[k] : null);
    const cls = (k: keyof typeof errors) => `field ${err(k) ? "border-danger!" : ""}`;

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        touched.submit();
        if (hasErrors) {
            setMsg({ ok: false, text: "Проверьте поля, отмеченные красным" });
            return;
        }
        setBusy(true);
        setMsg(null);
        try {
            await usersApi.update({
                name: name.trim(),
                phone: normalizePhone(phone),
                about: about.trim(),
            });
            if (isBusiness) {
                await usersApi.updateBusiness({
                    companyName: company.trim(),
                    contactInfo: contact.trim(),
                });
            }
            await reload();
            setMsg({ ok: true, text: "Сохранено" });
        } catch (e2) {
            setMsg({ ok: false, text: errorMessage(e2) });
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            <form onSubmit={submit} noValidate className="card max-w-2xl space-y-5 p-6 sm:p-8">
                <Row label="Почта">
                    <input className="field opacity-60" value={user.email} disabled />
                </Row>
                <Row label="Имя" error={err("name")}>
                    <input
                        className={cls("name")}
                        value={name}
                        maxLength={100}
                        autoComplete="name"
                        aria-invalid={!!err("name")}
                        onChange={(e) => setName(cleanName(e.target.value))}
                        onBlur={() => {
                            touched.touch("name");
                            setName((v) => v.trim());
                        }}
                    />
                </Row>
                <Row label="Телефон" error={err("phone")}>
                    <PhoneInput
                        className={cls("phone")}
                        value={phone}
                        aria-invalid={!!err("phone")}
                        onChange={setPhone}
                        onBlur={() => touched.touch("phone")}
                    />
                </Row>
                {isBusiness && (
                    <>
                        <Row label="Компания" error={err("company")}>
                            <input
                                className={cls("company")}
                                value={company}
                                maxLength={200}
                                autoComplete="organization"
                                aria-invalid={!!err("company")}
                                onChange={(e) => setCompany(cleanText(e.target.value))}
                                onBlur={() => {
                                    touched.touch("company");
                                    setCompany((v) => v.trim());
                                }}
                            />
                        </Row>
                        <Row label="Контакты для связи" error={err("contact")}>
                            <input
                                className={cls("contact")}
                                value={contact}
                                maxLength={500}
                                placeholder="Telegram, телефон или почта"
                                aria-invalid={!!err("contact")}
                                onChange={(e) => setContact(cleanText(e.target.value))}
                                onBlur={() => {
                                    touched.touch("contact");
                                    setContact((v) => v.trim());
                                }}
                            />
                        </Row>
                    </>
                )}
                <Row label="О себе">
                    <textarea
                        className="field resize-none"
                        rows={4}
                        maxLength={ABOUT_MAX}
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                    />
                    <CountHint value={about} max={ABOUT_MAX} />
                </Row>

                {msg && (
                    <p className={`text-sm ${msg.ok ? "text-accent" : "text-danger"}`}>
                        {msg.text}
                    </p>
                )}
                <button className="btn w-full sm:w-auto" disabled={busy}>
                    {busy ? "Сохраняем…" : "Сохранить"}
                </button>
            </form>
            <PasswordForm />
        </>
    );
}

function Row({
    label,
    error,
    children,
}: {
    label: string;
    error?: string | null;
    children: React.ReactNode;
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm text-white/60">{label}</span>
            {children}
            {error && <span className="mt-1.5 block text-xs text-danger">{error}</span>}
        </label>
    );
}
