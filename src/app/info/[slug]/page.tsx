import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { documents, getDoc } from "@/data/documents";
import { formatDate } from "@/lib/format";
import { createMetadata } from "@/lib/seo";

import { DocBlocks } from "../ui/DocBlocks";
import { DocIconView } from "../ui/DocIconView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return documents.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const doc = getDoc(slug);
    if (!doc) return {};
    return createMetadata({ title: doc.title, description: doc.description, path: `/info/${doc.slug}` });
}

export default async function DocumentPage({ params }: Props) {
    const { slug } = await params;
    const doc = getDoc(slug);
    if (!doc) notFound();

    const others = documents.filter((d) => d.slug !== doc.slug);

    return (
        <main className="mx-auto max-w-5xl px-6 py-16">
            <Link href="/info" className="inline-flex items-center gap-2 text-sm text-white/40 transition hover:text-white">
                <ArrowLeft size={16} /> Все документы
            </Link>

            <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_240px]">
                <article>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <DocIconView name={doc.icon} size={26} />
                    </span>
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{doc.title}</h1>
                    <p className="mt-3 text-sm text-white/40">Редакция от {formatDate(doc.updated)}</p>

                    <div className="mt-10 space-y-8">
                        {doc.sections.map((s) => (
                            <section key={s.heading}>
                                <h2 className="text-xl font-semibold">{s.heading}</h2>
                                <DocBlocks blocks={s.blocks} />
                            </section>
                        ))}
                    </div>
                </article>

                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <p className="mb-3 text-xs font-semibold tracking-widest text-white/35 uppercase">Другие документы</p>
                    <ul className="space-y-1">
                        {others.map((d) => (
                            <li key={d.slug}>
                                <Link
                                    href={`/info/${d.slug}`}
                                    className="block rounded-lg px-3 py-2 text-sm text-white/55 transition hover:bg-white/5 hover:text-white"
                                >
                                    {d.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </aside>
            </div>
        </main>
    );
}
