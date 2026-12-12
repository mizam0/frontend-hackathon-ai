import { Metadata } from "next";
import { cases } from "@/data/portfolio";
import { createMetadata } from "@/lib/seo";

import CaseList from "./ui/CaseList";

export const metadata: Metadata = createMetadata({
    title: "Кейсы",
    description: "Реальные проекты по внедрению ИИ: задача, решение, сроки, бюджет и результат в цифрах.",
    path: "/portfolio",
});

export default function PortfolioPage() {
    return (
        <main className="mx-auto max-w-6xl px-6 py-16">
            <p className="eyebrow">Портфолио</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
                Завершённые проекты и их <span className="text-accent">результат.</span>
            </h1>
            <p className="mt-5 max-w-xl text-muted">
                Нажмите на кейс, чтобы увидеть задачу, решение и итоговые цифры.
            </p>

            <CaseList items={cases} />
        </main>
    );
}
