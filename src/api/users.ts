import { get, patch, put } from "@/lib/api";
import type { CoefficientInfo, User } from "@/types/user";

export const usersApi = {
    me: () => get<User>("/users/me"),
    update: (data: { name?: string; phone?: string; about?: string }) => patch<User>("/users/me", data),
    updateBusiness: (data: { companyName?: string; contactInfo?: string }) =>
        patch<unknown>("/users/me/business", data),
    setAvailability: (isAvailable: boolean) => put<unknown>("/users/me/availability", { isAvailable }),
    coefficient: () => get<CoefficientInfo>("/users/me/coefficient"),
};
