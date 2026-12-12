import { Check } from "@phosphor-icons/react/dist/ssr";

import { STAGES } from "@/lib/order-status";

export default function Stepper({ current }: { current: number }) {
    return (
        <ol className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {STAGES.map((label, i) => {
                const done = i < current;
                const active = i === current;
                return (
                    <li key={label} className="relative">
                        <div
                            className={`h-1 rounded-full ${done || active ? "bg-accent" : "bg-white/10"} ${
                                active ? "animate-pulse" : ""
                            }`}
                        />
                        <div className="mt-3 flex items-center gap-2">
                            <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                                    done
                                        ? "bg-accent text-black"
                                        : active
                                          ? "border border-accent text-accent"
                                          : "border border-white/15 text-white/30"
                                }`}
                            >
                                {done ? <Check size={11} weight="bold" /> : i + 1}
                            </span>
                            <span className={`text-xs leading-tight ${active ? "text-white" : "text-white/40"}`}>
                                {label}
                            </span>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
