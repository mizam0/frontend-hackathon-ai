import { formatDateTime } from "@/lib/format";
import type { OrderEvent } from "@/types/order";

export default function Timeline({ events }: { events: OrderEvent[] }) {
    if (!events.length) return <p className="text-sm text-muted">Событий пока нет.</p>;

    const sorted = [...events].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

    return (
        <ol className="relative space-y-5 border-l border-white/10 pl-6">
            {sorted.map((e, i) => (
                <li key={i} className="relative">
                    <span
                        className={`absolute top-1.5 -left-7.75 h-2.5 w-2.5 rounded-full ${
                            i === 0 ? "bg-accent shadow-[0_0_10px_var(--accent)]" : "bg-white/25"
                        }`}
                    />
                    <p className="text-sm leading-6">{e.message}</p>
                    <p className="mt-0.5 text-xs text-white/35">{formatDateTime(e.createdAt)}</p>
                </li>
            ))}
        </ol>
    );
}
