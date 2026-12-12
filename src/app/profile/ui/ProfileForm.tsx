"use client";

import { useState, type FormEvent } from "react";

import { usersApi } from "@/api/users";
import { useAuth } from "@/components/providers/AuthProvider";
import { errorMessage } from "@/lib/api";

export default function ProfileForm() {
    const { user, reload } = useAuth();
    const [name, setName] = useState(user?.name ?? "");
    const [phone, setPhone] = useState(user?.phone ?? "");
    const [about, setAbout] = useState(user?.about ?? "");
    const [company, setCompany] = useState(user?.businessProfile?.companyName ?? "");
    const [contact, setContact] = useState(user?.businessProfile?.contactInfo ?? "");
    const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
    const [busy, setBusy] = useState(false);

    if (!user) return null;
    const isBusiness = user.role === "BUSINESS";

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setMsg(null);
        try {
            await usersApi.update({ name: name.trim(), phone: phone.trim(), about });
            if (isBusiness) {
                await usersApi.updateBusiness({ companyName: company.trim(), contactInfo: contact.trim() });
            }
            await reload();
            setMsg({ ok: true, text: "Сохранено" });
        } catch (err) {
            setMsg({ ok: false, text: errorMessage(err) });
        } finally {
            setBusy(false);
        }
    };

    return (
        <form onSubmit={submit} className="card max-w-2xl space-y-5 p-6 sm:p-8">
            <Row label="Почта">
                <input className="field opacity-60" value={user.email} disabled />
            </Row>
            <Row label="Имя">
                <input className="field" value={name} maxLength={100} onChange={(e) => setName(e.target.value)} />
            </Row>
            <Row label="Телефон">
                <input
                    className="field"
                    inputMode="tel"
                    placeholder="+7 900 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
            </Row>
            {isBusiness && (
                <>
                    <Row label="Компания">
                        <input className="field" value={company} onChange={(e) => setCompany(e.target.value)} />
                    </Row>
                    <Row label="Контакты для связи">
                        <input className="field" value={contact} onChange={(e) => setContact(e.target.value)} />
                    </Row>
                </>
            )}
            <Row label="О себе">
                <textarea
                    className="field resize-none"
                    rows={4}
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                />
            </Row>

            {msg && <p className={`text-sm ${msg.ok ? "text-accent" : "text-danger"}`}>{msg.text}</p>}
            <button className="btn" disabled={busy}>
                {busy ? "Сохраняем…" : "Сохранить"}
            </button>
        </form>
    );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm text-white/60">{label}</span>
            {children}
        </label>
    );
}
