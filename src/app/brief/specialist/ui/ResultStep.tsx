"use client";

import { CheckCircle, EnvelopeSimple, Gauge } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

import Controls from "@/components/brief/Controls";
import Stage from "@/components/brief/Stage";
import { useAuth } from "@/components/providers/AuthProvider";
import type { SpecialistBrief } from "@/types/brief";

export default function ResultStep({ brief }: { brief: SpecialistBrief | null }) {
    const router = useRouter();
    const { isVerified, openVerify } = useAuth();
    const score = brief?.aiScore;

    return (
        <Stage
            stepKey="result"
            eyebrow="Готово"
            question="Мы составили ваш профиль. Вот что получилось."
            hint={brief?.aiSummary ?? undefined}
            wide
        >
            <div className="max-h-[40vh] space-y-3 overflow-y-auto pr-1">
                {typeof score === "number" && (
                    <div className="flex items-center gap-4 rounded-2xl border border-accent/30 bg-accent/8 p-5">
                        <Gauge size={32} weight="duotone" className="shrink-0 text-accent" />
                        <div>
                            <p className="text-xs text-white/45">Ваш стартовый коэффициент</p>
                            <p className="text-3xl font-bold text-accent">{score.toFixed(2)}</p>
                        </div>
                        <p className="ml-auto hidden max-w-55 text-xs leading-5 text-white/40 sm:block">
                            Максимум по брифу 0.80. Дальше он растёт за успешные заказы и сдачу в срок.
                        </p>
                    </div>
                )}

                {brief?.aiExplanation && (
                    <div className="rounded-2xl border border-white/10 bg-white/4 p-5 text-sm leading-6 text-white/65">
                        {brief.aiExplanation}
                    </div>
                )}

                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/4 p-5 text-sm text-white/65">
                    {isVerified ? (
                        <CheckCircle size={22} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
                    ) : (
                        <EnvelopeSimple size={22} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
                    )}
                    <p>
                        {isVerified
                            ? "Почта подтверждена. Осталось заполнить реквизиты в кабинете, и после одобрения начнут приходить заказы."
                            : "Чтобы сохранить профиль и получать заказы, подтвердите почту кодом из письма. Затем заполните реквизиты в кабинете."}
                    </p>
                </div>
            </div>

            {isVerified ? (
                <Controls onNext={() => router.replace("/profile")} nextLabel="В кабинет" />
            ) : (
                <Controls onNext={openVerify} nextLabel="Подтвердить почту" />
            )}
        </Stage>
    );
}
