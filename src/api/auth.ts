import { get, post } from "@/lib/api";
import type { QuickStartResult, Role, User } from "@/types/user";

export const authApi = {
    quickStart: (email: string, role: Role) =>
        post<QuickStartResult>("/auth/quick-start", { email, role }),
    requestCode: (email: string) => post<{ ok: boolean }>("/auth/code/request", { email }),
    verifyCode: (email: string, code: string) =>
        post<{ ok: boolean }>("/auth/code/verify", { email, code }),
    login: (email: string, password: string) =>
        post<{ ok: boolean }>("/auth/login", { email, password }),
    setPassword: (password: string, currentPassword?: string) =>
        post<{ ok: boolean }>("/auth/password", { password, currentPassword }),
    logout: () => post<{ ok: boolean }>("/auth/logout"),
    me: () => get<User>("/auth/me"),
};
