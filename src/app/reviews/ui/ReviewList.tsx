"use client";

import { ChatCircleText } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";

import { reviewsApi } from "@/api/specialist";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";
import { errorMessage } from "@/lib/api";
import type { PublicReview } from "@/types/review";

import ReviewCard from "./ReviewCard";

const PAGE_SIZE = 12;

export default function ReviewList() {
    const first = useLoad(() => reviewsApi.publicList(1, PAGE_SIZE));
    const [more, setMore] = useState<PublicReview[]>([]);
    const [page, setPage] = useState(1);
    const [busy, setBusy] = useState(false);
    const [moreError, setMoreError] = useState("");

    if (first.loading) return <Spinner />;

    if (first.error || !first.data) {
        return (
            <div className="card mt-14 flex flex-col items-start gap-4 p-8">
                <p className="text-lg font-semibold">Не удалось загрузить отзывы</p>
                <p className="text-sm text-muted">{first.error || "Попробуйте ещё раз чуть позже."}</p>
                <button className="btn-outline" onClick={first.reload}>
                    Повторить
                </button>
            </div>
        );
    }

    const { total } = first.data;
    const items = [...first.data.items, ...more];
    const hasMore = items.length < total;

    const loadMore = async () => {
        setBusy(true);
        setMoreError("");
        try {
            const next = page + 1;
            const res = await reviewsApi.publicList(next, PAGE_SIZE);
            setMore((prev) => {
                const seen = new Set([...first.data!.items, ...prev].map((r) => r.id));
                return [...prev, ...res.items.filter((r) => !seen.has(r.id))];
            });
            setPage(next);
        } catch (e) {
            setMoreError(errorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="card mt-14 flex flex-col items-center px-6 py-16 text-center">
                <ChatCircleText size={40} className="text-accent" />
                <p className="mt-5 text-xl font-semibold">Отзывов пока нет</p>
                <p className="mt-2 max-w-md text-sm text-muted">
                    Первые отзывы появятся после завершения проектов. Станьте тем, чей опыт увидят остальные.
                </p>
                <Link href="/auth?role=business" className="btn mt-8">
                    Создать заказ
                </Link>
            </div>
        );
    }

    return (
        <div className="mt-14">
            <p className="text-sm text-white/40">
                Всего отзывов: <span className="font-semibold text-white/70">{total}</span>
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((r, i) => (
                    <ReviewCard key={r.id} item={r} index={i % PAGE_SIZE} />
                ))}
            </div>

            {hasMore && (
                <div className="mt-10 flex flex-col items-center gap-3">
                    <button className="btn-outline" onClick={loadMore} disabled={busy}>
                        {busy ? "Загружаем…" : "Показать ещё"}
                    </button>
                    {moreError && <p className="text-sm text-danger">{moreError}</p>}
                </div>
            )}

            <div className="card mt-14 flex flex-col items-start justify-between gap-5 p-8 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xl font-semibold">Хотите внедрить ИИ в свой бизнес?</p>
                    <p className="mt-1 text-sm text-muted">
                        Расскажите о задаче — предложим варианты с ценой и сроками.
                    </p>
                </div>
                <Link href="/auth?role=business" className="btn shrink-0">
                    Создать заказ
                </Link>
            </div>
        </div>
    );
}
