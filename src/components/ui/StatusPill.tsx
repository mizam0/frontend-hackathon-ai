import { ORDER_STATUS, TONE_CLASS } from "@/lib/order-status";
import type { OrderStatus } from "@/types/order";

export default function StatusPill({ status }: { status: OrderStatus }) {
    const meta = ORDER_STATUS[status];
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${TONE_CLASS[meta.tone]}`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {meta.label}
        </span>
    );
}
