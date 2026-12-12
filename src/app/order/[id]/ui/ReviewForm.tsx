"use client";

import { Star } from "@phosphor-icons/react";
import { useState } from "react";

import { reviewsApi } from "@/api/specialist";
import { errorMessage } from "@/lib/api";

export default function ReviewForm({ orderId }: { orderId: string }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [allowContact, setAllowContact] = useState(false);
    const [phone, setPhone] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [done, setDone] = useState(false);

    const submit = async () => {
        setBusy(true);
        setError("");
        try {
            await reviewsApi.create({
                orderId,
                rating,
                allowContact,
                ...(comment.trim() ? { comment: comment.trim() } : {}),
                ...(allowContact && phone.trim() ? { contactPhone: phone.trim() } : {}),
            });
            setDone(true);
        } catch (e) {
            const msg = errorMessage(e);
            if (/уже/i.test(msg)) setDone(true);
            else setError(msg);
        } finally {
            setBusy(false);
        }
    };

    if (done) {
        return (
            <div className="card p-6 text-sm text-white/70">
                Спасибо за отзыв! Он появится на сайте после модерации.
            </div>
        );
    }

    return (
        <div className="card space-y-4 p-6 sm:p-8">
            <div>
                <h2 className="text-xl font-semibold">Оцените работу платформы</h2>
                <p className="mt-1 text-sm text-muted">Это занимает полминуты и помогает нам стать лучше.</p>
            </div>

            <div className="flex gap-1" role="radiogroup" aria-label="Оценка">
                {[1, 2, 3, 4, 5].map((n) => (
                    <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={rating === n}
                        aria-label={`${n} из 5`}
                        onClick={() => setRating(n)}
                        className="cursor-pointer p-0.5"
                    >
                        <Star
                            size={30}
                            weight={n <= rating ? "fill" : "regular"}
                            className={n <= rating ? "text-accent" : "text-white/25"}
                        />
                    </button>
                ))}
            </div>

            <textarea
                className="field resize-none"
                rows={3}
                placeholder="Комментарий (необязательно)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
            />

            <label className="flex cursor-pointer items-center gap-3 text-sm text-white/70">
                <input
                    type="checkbox"
                    className="h-4 w-4 accent-[#9eff00]"
                    checked={allowContact}
                    onChange={(e) => setAllowContact(e.target.checked)}
                />
                Показать мой телефон в отзыве, чтобы со мной могли связаться
            </label>
            {allowContact && (
                <input
                    className="field"
                    inputMode="tel"
                    placeholder="+7 900 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
            )}

            {error && <p className="text-sm text-danger">{error}</p>}
            <button className="btn" disabled={busy || rating === 0} onClick={submit}>
                {busy ? "Отправляем…" : "Отправить отзыв"}
            </button>
        </div>
    );
}
