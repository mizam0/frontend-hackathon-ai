"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { specialistBriefApi } from "@/api/briefs";
import { skillsApi } from "@/api/skills";
import RequireAuth from "@/components/auth/RequireAuth";
import { useAuth } from "@/components/providers/AuthProvider";
import Controls from "@/components/brief/Controls";
import CutsceneShell from "@/components/brief/CutsceneShell";
import Stage from "@/components/brief/Stage";
import TextAnswer from "@/components/brief/TextAnswer";
import Thinking from "@/components/brief/Thinking";
import { errorMessage } from "@/lib/api";
import { cleanText, contactError } from "@/lib/validation";
import type { BaseQuestion, SpecialistBrief as Brief, SpecialistType } from "@/types/brief";
import type { SkillCategory } from "@/types/skill";

import ResultStep from "./ResultStep";
import SkillPicker, { type SkillLevels } from "./SkillPicker";

type Phase = "intro" | "who" | "base" | "links" | "skills" | "creating" | "ai" | "evaluating" | "done";

const URL_RE = /^https?:\/\/\S+\.\S+/i;

export default function SpecialistBrief() {
    return (
        <RequireAuth roles={["SPECIALIST"]}>
            <Flow />
        </RequireAuth>
    );
}

function Flow() {
    const router = useRouter();
    const { user, reload } = useAuth();

    const [questions, setQuestions] = useState<BaseQuestion[]>([]);
    const [categories, setCategories] = useState<SkillCategory[]>([]);
    const [phase, setPhase] = useState<Phase>("intro");
    const [idx, setIdx] = useState(0);
    const [displayName, setDisplayName] = useState(user?.name ?? "");
    const [contact, setContact] = useState(user?.email ?? "");
    const [type, setType] = useState<SpecialistType>("INDIVIDUAL");
    const [base, setBase] = useState<Record<string, string>>({});
    const [links, setLinks] = useState("");
    const [skills, setSkills] = useState<SkillLevels>({});
    const [brief, setBrief] = useState<Brief | null>(null);
    const [aiAnswers, setAiAnswers] = useState<Record<string, string>>({});
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([specialistBriefApi.questions(), skillsApi.list()])
            .then(([q, c]) => {
                setQuestions(q);
                setCategories(c);
            })
            .catch((e) => setError(errorMessage(e)));
    }, []);

    const aiCount = brief?.aiQuestions.length ?? 5;
    const total = questions.length + aiCount + 3;
    const progress = useMemo(() => {
        const map: Record<Phase, number> = {
            intro: 0,
            who: 1,
            base: 1 + idx + 1,
            links: questions.length + 2,
            skills: questions.length + 3,
            creating: questions.length + 3,
            ai: questions.length + 3 + idx,
            evaluating: total,
            done: total,
        };
        return map[phase] / total;
    }, [phase, idx, questions.length, total]);

    const parsedLinks = links
        .split(/[\s,]+/)
        .map((l) => l.trim())
        .filter(Boolean);
    const linksValid = parsedLinks.length <= 10 && parsedLinks.every((l) => URL_RE.test(l));
    const skillCount = Object.keys(skills).length;

    const createBrief = async () => {
        setError("");
        setPhase("creating");
        try {
            const created = await specialistBriefApi.submitBase({
                displayName: displayName.trim(),
                contact: contact.trim(),
                specialistType: type,
                experience: base.experience,
                projects: base.projects,
                ...(parsedLinks.length ? { links: parsedLinks } : {}),
                skills: Object.entries(skills).map(([skillId, level]) => ({ skillId, level })),
            });
            setBrief(created);
            setIdx(0);
            setPhase("ai");
        } catch (e) {
            setError(errorMessage(e));
            setPhase("skills");
        }
    };

    const evaluate = async () => {
        if (!brief) return;
        setError("");
        setPhase("evaluating");
        try {
            const res = await specialistBriefApi.submitAnswers(
                brief.aiQuestions.map((q) => ({ id: q.id, answer: aiAnswers[q.id] ?? "" })),
            );
            setBrief(res);
            await reload();
            setPhase("done");
        } catch (e) {
            setError(errorMessage(e));
            setIdx(Math.max(0, aiCount - 1));
            setPhase("ai");
        }
    };

    const nextAi = () => {
        if (brief && idx + 1 < brief.aiQuestions.length) setIdx(idx + 1);
        else evaluate();
    };

    const backAi = () => {
        if (idx > 0) setIdx(idx - 1);
        else setPhase("skills");
    };

    const nextBase = () => {
        if (idx + 1 < questions.length) setIdx(idx + 1);
        else setPhase("links");
    };

    const backBase = () => {
        if (idx > 0) setIdx(idx - 1);
        else setPhase("who");
    };

    return (
        <CutsceneShell label="Бриф специалиста" progress={progress} onClose={() => router.push("/profile")}>
            {phase === "intro" && (
                <Stage
                    stepKey="intro"
                    eyebrow="Бриф · 5 минут"
                    question="Расскажите, что вы умеете. Мы подберём заказы под вас."
                    hint="Несколько вопросов о вас, навыки с уровнями, затем ИИ задаст уточнения и оценит опыт."
                >
                    {error && <p className="mb-4 text-sm text-danger">{error}</p>}
                    <Controls
                        onNext={() => setPhase("who")}
                        disabled={!questions.length || !categories.length}
                        nextLabel="Поехали"
                    />
                </Stage>
            )}

            {phase === "who" && (
                <Stage stepKey="who" eyebrow="Знакомство" question="Как к вам обращаться и как с вами связаться?">
                    <div className="space-y-3">
                        <input
                            className="field"
                            autoFocus
                            placeholder="Имя или название команды"
                            aria-label="Имя или название команды"
                            autoComplete="name"
                            value={displayName}
                            maxLength={100}
                            onChange={(e) => setDisplayName(cleanText(e.target.value))}
                            onBlur={() => setDisplayName((v) => v.trim())}
                        />
                        <div>
                            <input
                                className="field"
                                placeholder="Контакт: @telegram, телефон или почта"
                                aria-label="Контакт для связи"
                                autoComplete="off"
                                autoCapitalize="none"
                                spellCheck={false}
                                value={contact}
                                maxLength={200}
                                onChange={(e) => setContact(cleanText(e.target.value))}
                                onBlur={() => setContact((v) => v.trim())}
                            />
                            {contact.trim() && contactError(contact) && (
                                <p className="mt-1.5 text-xs text-white/40">{contactError(contact)}</p>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {(
                                [
                                    ["INDIVIDUAL", "Работаю один"],
                                    ["COMPANY", "Команда / компания"],
                                ] as const
                            ).map(([v, label]) => (
                                <button
                                    key={v}
                                    type="button"
                                    onClick={() => setType(v)}
                                    className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-medium transition ${
                                        type === v
                                            ? "border-accent bg-accent/10 text-accent"
                                            : "border-white/10 bg-white/5 text-white/70 hover:border-white/25"
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <Controls
                        onNext={() => {
                            setIdx(0);
                            setPhase("base");
                        }}
                        onBack={() => setPhase("intro")}
                        disabled={!displayName.trim() || !!contactError(contact)}
                    />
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
                        onBack={backBase}
                        min={10}
                        rows={6}
                    />
                </Stage>
            )}

            {phase === "links" && (
                <Stage
                    stepKey="links"
                    eyebrow="Портфолио"
                    question="Есть ссылки на работы: GitHub, сайт, кейсы?"
                    hint="Необязательно. Можно несколько, через пробел или запятую."
                >
                    <TextAnswer
                        value={links}
                        onChange={setLinks}
                        onNext={() => setPhase("skills")}
                        onBack={() => {
                            setIdx(questions.length - 1);
                            setPhase("base");
                        }}
                        optional
                        rows={3}
                        placeholder="https://github.com/you"
                        error={!linksValid ? "Проверьте ссылки: нужен формат https://… (не больше 10)" : undefined}
                    />
                </Stage>
            )}

            {phase === "skills" && (
                <Stage
                    stepKey="skills"
                    eyebrow="Навыки"
                    question="Отметьте, чем владеете, и оцените уровень."
                    hint="Нужен хотя бы один навык. Честная оценка помогает подбирать вам подходящие заказы."
                    wide
                >
                    <SkillPicker categories={categories} value={skills} onChange={setSkills} />
                    <Controls
                        onNext={createBrief}
                        onBack={() => setPhase("links")}
                        disabled={skillCount === 0 || !linksValid}
                        nextLabel="Отправить"
                        error={error}
                        hint={skillCount ? `Выбрано: ${skillCount}` : undefined}
                    />
                </Stage>
            )}

            {phase === "creating" && (
                <Thinking phrases={["Читаем ваш опыт…", "Готовим вопросы под ваши навыки…", "Ещё секунду…"]} />
            )}

            {phase === "ai" && brief?.aiQuestions[idx] && (
                <Stage
                    stepKey={`ai-${brief.aiQuestions[idx].id}`}
                    eyebrow={`Уточнение ${idx + 1} из ${brief.aiQuestions.length}`}
                    question={brief.aiQuestions[idx].question}
                    hint="Конкретика и цифры работают лучше общих слов."
                >
                    <TextAnswer
                        value={aiAnswers[brief.aiQuestions[idx].id] ?? ""}
                        onChange={(v) => setAiAnswers((a) => ({ ...a, [brief.aiQuestions[idx].id]: v }))}
                        onNext={nextAi}
                        onBack={backAi}
                        optional
                        rows={4}
                        error={error}
                        nextLabel={idx + 1 === brief.aiQuestions.length ? "Завершить" : undefined}
                    />
                </Stage>
            )}

            {phase === "evaluating" && (
                <Thinking phrases={["Оцениваем опыт…", "Сверяем навыки и проекты…", "Готовим итог…"]} />
            )}

            {phase === "done" && <ResultStep brief={brief} />}
        </CutsceneShell>
    );
}
