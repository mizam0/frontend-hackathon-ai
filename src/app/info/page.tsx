import Link from "next/link";

import { documents } from "@/data/documents";
import { createMetadata } from "@/lib/seo";

import { DocIconView } from "./ui/DocIconView";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
    title: "Документы",
    description: "Оферта, соглашение, политика персональных данных и cookie, правила для заказчиков и исполнителей, платежи, возвраты и правила контента.",
    path: "/info",
});

export default function InfoPage() {
    return (
        <main className="mx-auto max-w-5xl px-6 py-16">
            <p className="eyebrow">Информация</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Документы</h1>
            <p className="mt-4 max-w-xl text-muted">Правила платформы: всё, что стоит знать до начала работы.</p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {documents.map((d) => (
                    <Link
                        key={d.slug}
                        href={`/info/${d.slug}`}
                        className="card group p-5 transition hover:border-accent/40 hover:bg-surface-hover"
                    >
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                <DocIconView name={d.icon} />
                            </span>
                            <h2 className="font-semibold">{d.title}</h2>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-muted">{d.description}</p>
                    </Link>
                ))}
            </div>
        </main>
    );
}
