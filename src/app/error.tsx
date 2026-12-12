"use client";

import { ArrowClockwise } from "@phosphor-icons/react";

import ErrorScreen from "@/components/ui/ErrorScreen";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <ErrorScreen
            code="500"
            title="Что-то сломалось"
            text="Мы уже в курсе и чиним. Попробуйте обновить страницу."
            joke="Это не баг, это фича. Просто очень ранняя."
            actions={
                <button onClick={reset} className="btn">
                    <ArrowClockwise size={18} weight="bold" /> Попробовать снова
                </button>
            }
        />
    );
}
