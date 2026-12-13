"use client";

import Link from "next/link";

import { reviewsApi } from "@/api/specialist";
import { useLoad } from "@/hooks/useLoad";

import ReviewCard from "@/app/reviews/ui/ReviewCard";

const COUNT = 3;

export default function LatestReviews() {
    const { data, loading } = useLoad(() => reviewsApi.publicList(1, COUNT));

    // Нет отзывов или API недоступен — секцию на главной просто не показываем
    if (!loading && !data?.items.length) return null;

    return (
        <section className="py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="eyebrow">Отзывы</p>
                    <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                        Что говорят заказчики
                    </h2>
                </div>
                <Link href="/reviews" className="btn-outline">
                    Все отзывы
                </Link>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {loading
                    ? Array.from({ length: COUNT }).map((_, i) => (
                          <div key={i} className="card h-56 animate-pulse bg-white/3" aria-hidden />
                      ))
                    : data!.items.map((r, i) => <ReviewCard key={r.id} item={r} index={i} />)}
            </div>
        </section>
    );
}
