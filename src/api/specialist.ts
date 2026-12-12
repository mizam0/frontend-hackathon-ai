import { get, post } from "@/lib/api";
import type { Assignment } from "@/types/assignment";
import type { Discipline } from "@/types/discipline";
import type { CreateReview, Page, PublicReview } from "@/types/review";
import type { VerificationForm, VerificationState } from "@/types/verification";

export const assignmentsApi = {
    list: () => get<Assignment[]>("/assignments"),
    byId: (id: string) => get<Assignment>(`/assignments/${id}`),
    accept: (id: string) => post<unknown>(`/assignments/${id}/accept`),
    decline: (id: string, reason: string) => post<unknown>(`/assignments/${id}/decline`, { reason }),
    dispute: (id: string, data: { proposedPrice?: number; proposedDays?: number; reason: string }) =>
        post<unknown>(`/assignments/${id}/dispute`, data),
};

export const verificationApi = {
    get: () => get<VerificationState>("/verification"),
    submit: (data: VerificationForm) => post<{ status: string; rejectReason: string | null }>("/verification", data),
};

export const disciplineApi = {
    get: () => get<Discipline>("/discipline"),
    appeal: (text: string) => post<unknown>("/discipline/appeal", { text }),
};

export const reviewsApi = {
    publicList: (page = 1, limit = 10) => get<Page<PublicReview>>("/reviews/public", { params: { page, limit } }),
    create: (data: CreateReview) => post<unknown>("/reviews", data),
};
