import type { Money } from "./order";

export type BriefStatus = "DRAFT" | "QUESTIONS_READY" | "ANALYZING" | "COMPLETED" | "FAILED";

export type BaseQuestion = { key: string; question: string };

export type AiQuestion = { id: string; question: string; answer: string | null };

export type AiAnswer = { id: string; answer: string };

export type Solution = {
    id: string;
    title: string;
    description: string;
    expectedBenefit: string;
    difficulty: number;
    price: Money;
    deadlineDays: number;
    technicalSpec?: string;
};

export type BusinessBrief = {
    id: string;
    status: BriefStatus;
    aiQuestions: AiQuestion[];
    createdAt?: string;
    needTraining?: boolean;
    solutions?: Solution[];
    order?: { id: string; status: string; title?: string | null } | null;
};

export type BusinessBaseAnswers = { pain: string; scale: string; success: string };

export type BusinessAnswersPayload = {
    answers: AiAnswer[];
    needTraining: boolean;
    traineeName?: string;
    traineePhone?: string;
};

export type SpecialistType = "INDIVIDUAL" | "COMPANY";

export type SpecialistBaseForm = {
    displayName: string;
    contact: string;
    specialistType: SpecialistType;
    experience: string;
    projects: string;
    links?: string[];
    skills: { skillId: string; level: number }[];
};

export type SpecialistBrief = {
    id: string;
    status: BriefStatus;
    aiQuestions: AiQuestion[];
    aiSummary: string | null;
    aiScore: number | null;
    aiExplanation: string | null;
};
