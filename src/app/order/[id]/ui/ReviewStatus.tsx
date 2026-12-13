import { CheckCircle, Clock, Phone, Star } from "@phosphor-icons/react";

import { formatDate } from "@/lib/format";
import type { OrderReview } from "@/types/review";

export default function ReviewStatus({ review }: { review: OrderReview }) {
    const published = review.approved;

    return (
        <div className={`card p-6 sm:p-8 ${published ? "border-accent/30" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                            published ? "bg-accent/10 text-accent" : "bg-warning/10 text-warning"
                        }`}
                    >
                        {published ? <CheckCircle size={22} /> : <Clock size={22} />}
                    </span>
                    <div>
                        <h2 className="text-xl font-semibold">
                            {published ? "Отзыв опубликован" : "Отзыв на проверке"}
                        </h2>
                        <p className="mt-0.5 text-sm text-muted">
                            {published
                                ? "Спасибо! Ваш отзыв виден на странице отзывов."
                                : "Спасибо! Он появится на сайте после модерации."}
                        </p>
                    </div>
                </div>
                <span className="text-xs text-white/35">{formatDate(review.createdAt)}</span>
            </div>

            <div className="mt-6 rounded-xl border border-white/8 bg-white/3 p-5">
                <div className="flex gap-0.5" role="img" aria-label={`Оценка ${review.rating} из 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                            key={n}
                            size={20}
                            weight={n <= review.rating ? "fill" : "regular"}
                            className={n <= review.rating ? "text-accent" : "text-white/20"}
                        />
                    ))}
                </div>
                {review.comment && (
                    <p className="mt-3 text-sm leading-7 wrap-break-word whitespace-pre-line text-white/70">
                        {review.comment}
                    </p>
                )}
                {review.allowContact && review.contactPhone && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-white/45">
                        <Phone size={12} /> Телефон в отзыве: {review.contactPhone}
                    </p>
                )}
            </div>
        </div>
    );
}
