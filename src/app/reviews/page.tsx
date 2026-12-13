import { Metadata } from "next";

import { createMetadata } from "@/lib/seo";

import ReviewList from "./ui/ReviewList";

export const metadata: Metadata = createMetadata({
    title: "Отзывы",
    description: "Что говорят о платформе компании, которые уже внедрили ИИ: оценки и отзывы после завершённых проектов.",
    path: "/reviews",
});

export default function ReviewsPage() {
    return (
        <main className="mx-auto max-w-6xl px-6 py-16">
            <p className="eyebrow">Отзывы</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
                Что говорят о нас <span className="text-accent">заказчики.</span>
            </h1>
            <p className="mt-5 max-w-xl text-muted">
                Отзывы оставляют компании после приёмки работы. Каждый отзыв проходит модерацию перед публикацией.
            </p>

            <ReviewList />
        </main>
    );
}
