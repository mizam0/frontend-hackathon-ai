import { get, post } from "@/lib/api";
import type {
    BaseQuestion,
    BusinessAnswersPayload,
    BusinessBaseAnswers,
    BusinessBrief,
    AiAnswer,
    SpecialistBaseForm,
    SpecialistBrief,
} from "@/types/brief";

export const businessBriefsApi = {
    questions: () => get<BaseQuestion[]>("/business-briefs/questions"),
    create: (data: BusinessBaseAnswers) => post<BusinessBrief>("/business-briefs", data),
    answer: (id: string, data: BusinessAnswersPayload) =>
        post<BusinessBrief>(`/business-briefs/${id}/answers`, data),
    list: () => get<BusinessBrief[]>("/business-briefs"),
    byId: (id: string) => get<BusinessBrief>(`/business-briefs/${id}`),
};

export const specialistBriefApi = {
    questions: () => get<BaseQuestion[]>("/specialist-brief/questions"),
    submitBase: (data: SpecialistBaseForm) => post<SpecialistBrief>("/specialist-brief/base", data),
    submitAnswers: (answers: AiAnswer[]) =>
        post<SpecialistBrief>("/specialist-brief/answers", { answers }),
    get: () => get<SpecialistBrief | null>("/specialist-brief"),
};
