"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { businessBriefsApi } from "@/api/briefs";
import RequireAuth from "@/components/auth/RequireAuth";
import Controls from "@/components/brief/Controls";
import CutsceneShell from "@/components/brief/CutsceneShell";
import Stage from "@/components/brief/Stage";
import TextAnswer from "@/components/brief/TextAnswer";
import Thinking from "@/components/brief/Thinking";
import PhoneInput from "@/components/ui/PhoneInput";
import { errorMessage } from "@/lib/api";
import { cleanName, isPhoneComplete, nameError, normalizePhone, phoneError } from "@/lib/validation";
import type { BaseQuestion, BusinessBrief as Brief, Solution } from "@/types/brief";

import SolutionStep from "./SolutionStep";

type Phase = "intro" | "base" | "creating" | "ai" | "training" | "solving" | "solutions";

export default function BusinessBrief() {
    return (
        <RequireAuth roles={["BUSINESS"]}>
            <Flow />
        </RequireAuth>
    );
}

function Flow() {
    const router = useRouter();

    const [questions, setQuestions] = useState<BaseQuestion[]>([]);
    const [phase, setPhase] = useState<Phase>("intro");
    const [idx, setIdx] = useState(0);
    const [base, setBase] = useState<Record<string, string>>({});
    const [brief, setBrief] = useState<Brief | null>(null);
    const [aiAnswers, setAiAnswers] = useState<Record<string, string>>({});
    const [needTraining, setNeedTraining] = useState<boolean | null>(null);
    const [trainee, setTrainee] = useState({ name: "", phone: "" });
    const [error, setError] = useState("");
    const [result, setResult] = useState<{ orderId: string; solutions: Solution[] } | null>(null);

    useEffect(() => {
        businessBriefsApi
            .questions()
            .then(setQuestions)
            .catch((e) => setError(errorMessage(e)));
    }, []);

    const aiCount = brief?.aiQuestions.length ?? 5;
    const total = questions.length + aiCount + 1;
    const progress = useMemo(() => {
        if (phase === "intro") return 0;
        if (phase === "base") return idx / total;
        if (phase === "creating") return questions.length / total;
        if (phase === "ai") return (questions.length + idx) / total;
        if (phase === "training") return (total - 1) / total;
        return 1;
    }, [phase, idx, total, questions.length]);

    const close = () => router.push("/profile");

    const createBrief = async () => {
        setError("");
        setPhase("creating");
        try {
            const created = await businessBriefsApi.create({
                pain: base.pain,
                scale: base.scale,
                success: base.success,
            });
            setBrief(created);
            setIdx(0);
            setPhase("ai");
        } catch (e) {
            setError(errorMessage(e));
            setIdx(questions.length - 1);
            setPhase("base");
        }
    };

    const submit = async () => {
        if (!brief) return;
        setError("");
        setPhase("solving");
        try {
            const res = await businessBriefsApi.answer(brief.id, {
                answers: brief.aiQuestions.map((q) => ({ id: q.id, answer: aiAnswers[q.id] ?? "" })),
                needTraining: !!needTraining,
                ...(needTraining
                    ? { traineeName: trainee.name.trim(), traineePhone: normalizePhone(trainee.phone) }
                    : {}),
            });
            if (!res.order || !res.solutions?.length) {
                router.replace("/profile");
                return;
            }
            setResult({ orderId: res.order.id, solutions: res.solutions });
            setPhase("solutions");
        } catch (e) {
            setError(errorMessage(e));
            setPhase("training");
        }
    };

    const nextBase = () => {
        if (idx + 1 < questions.length) {
            setIdx(idx + 1);
            return;
        }
        createBrief();
    };

    const nextAi = () => {
        if (brief && idx + 1 < brief.aiQuestions.length) setIdx(idx + 1);
        else setPhase("training");
    };

    const backAi = () => {
        if (idx > 0) setIdx(idx - 1);
        else {
            setIdx(questions.length - 1);
            setPhase("base");
        }
    };

    const trainingValid =
        needTraining === false ||
        (needTraining === true && !nameError(trainee.name) && isPhoneComplete(trainee.phone));

    return (
        <CutsceneShell label="Бриф" progress={progress} onClose={close}>
            {phase === "intro" && (
                <Stage
                    stepKey="intro"
                    eyebrow="Бриф · 3 минуты"
                    question="Расскажите о задаче. Остальное мы возьмём на себя."
                    hint="Несколько вопросов, затем ИИ уточнит детали и подготовит варианты решения с ценой и сроками."
                >
                    {error && <p className="mb-4 text-sm text-danger">{error}</p>}
                    <Controls onNext={() => setPhase("base")} disabled={!questions.length} nextLabel="Поехали" />
                </Stage>
            )}

            {phase === "base" && questions[idx] && (
                <Stage
                    stepKey={`base-${idx}`}
                    eyebrow={`Вопрос ${idx + 1} из ${questions.length}`}
                    question={questions[idx].question}
                >
                    <TextAnswer
                        value={base[questions[idx].key] ?? ""}
                        onChange={(v) => setBase((b) => ({ ...b, [questions[idx].key]: v }))}
                        onNext={nextBase}
                        onBack={idx > 0 ? () => setIdx(idx - 1) : () => setPhase("intro")}
                        min={10}
                        rows={6}
                        error={error}
                        nextLabel={idx + 1 === questions.length ? "Отправить" : "Дальше"}
                    />
                </Stage>
            )}

            {phase === "creating" && (
                <Thinking
                    phrases={[
                        "Читаем ваши ответы…",
                        "Ищем узкие места в процессе…",
                        "Готовим уточняющие вопросы…",
                    ]}
                />
            )}

            {phase === "ai" && brief?.aiQuestions[idx] && (
                <Stage
                    stepKey={`ai-${brief.aiQuestions[idx].id}`}
                    eyebrow={`Уточнение ${idx + 1} из ${brief.aiQuestions.length}`}
                    question={brief.aiQuestions[idx].question}
                    hint="Можно ответить коротко или пропустить, если не знаете."
                >
                    <TextAnswer
                        value={aiAnswers[brief.aiQuestions[idx].id] ?? ""}
                        onChange={(v) => setAiAnswers((a) => ({ ...a, [brief.aiQuestions[idx].id]: v }))}
                        onNext={nextAi}
                        onBack={backAi}
                        optional
                        rows={4}
                    />
                </Stage>
            )}

            {phase === "training" && (
                <Stage
                    stepKey="training"
                    eyebrow="Последний шаг"
                    question="Нужно ли после внедрения обучить вашего сотрудника работе с решением?"
                    hint="Обучение — это +5 000 ₽ к стоимости заказа."
                >
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { v: true, label: "Да, нужно" },
                            { v: false, label: "Нет, справимся" },
                        ].map((o) => (
                            <button
                                key={String(o.v)}
                                onClick={() => setNeedTraining(o.v)}
                                className={`cursor-pointer rounded-xl border px-4 py-4 text-left font-medium transition ${
                                    needTraining === o.v
                                        ? "border-accent bg-accent/10 text-accent"
                                        : "border-white/10 bg-white/5 text-white/70 hover:border-white/25"
                                }`}
                            >
                                {o.label}
                            </button>
                        ))}
                    </div>

                    {needTraining && (
                        <div className="mt-4 space-y-3">
                            <div>
                                <input
                                    className="field"
                                    placeholder="Имя сотрудника"
                                    aria-label="Имя сотрудника"
                                    autoComplete="off"
                                    maxLength={100}
                                    value={trainee.name}
                                    onChange={(e) => setTrainee((t) => ({ ...t, name: cleanName(e.target.value) }))}
                                    onBlur={() => setTrainee((t) => ({ ...t, name: t.name.trim() }))}
                                />
                                {trainee.name.trim() && nameError(trainee.name) && (
                                    <p className="mt-1.5 text-xs text-danger">{nameError(trainee.name, "Имя")}</p>
                                )}
                            </div>
                            <div>
                                <PhoneInput
                                    aria-label="Телефон сотрудника"
                                    value={trainee.phone}
                                    onChange={(v) => setTrainee((t) => ({ ...t, phone: v }))}
                                />
                                {trainee.phone.length > 4 && phoneError(trainee.phone) && (
                                    <p className="mt-1.5 text-xs text-white/40">{phoneError(trainee.phone)}</p>
                                )}
                            </div>
                        </div>
                    )}

                    <Controls
                        onNext={submit}
                        onBack={() => {
                            setIdx(Math.max(0, aiCount - 1));
                            setPhase("ai");
                        }}
                        disabled={needTraining === null || !trainingValid}
                        nextLabel="Получить решения"
                        error={error}
                    />
                </Stage>
            )}

            {phase === "solving" && (
                <Thinking
                    phrases={[
                        "Собираем варианты решения…",
                        "Считаем цену и сроки…",
                        "Пишем техническое задание…",
                        "Почти готово…",
                    ]}
                />
            )}

            {phase === "solutions" && result && (
                <SolutionStep
                    solutions={result.solutions}
                    orderId={result.orderId}
                    needTraining={!!needTraining}
                    onChosen={() => router.replace(`/order/${result.orderId}`)}
                />
            )}
        </CutsceneShell>
    );
}
