import axios, { AxiosError, type AxiosRequestConfig, type InternalAxiosRequestConfig } from "axios";

export const VERIFY_REQUIRED_EVENT = "app:verify-required";
export const SESSION_EXPIRED_EVENT = "app:session-expired";

export class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }

    get needsVerification() {
        return this.status === 403 && /Подтвердите почту/i.test(this.message);
    }
}

type Retryable = InternalAxiosRequestConfig & { _retry?: boolean };

export const http = axios.create({
    baseURL: "/api",
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
});

let refreshing: Promise<boolean> | null = null;

// One shared refresh for parallel requests: the refresh token is single-use.
export const refresh = () =>
    (refreshing ??= axios
        .post("/api/auth/refresh", undefined, { withCredentials: true })
        .then(() => true)
        .catch(() => false)
        .finally(() => {
            refreshing = null;
        }));

const toError = (error: AxiosError<{ message?: string | string[] }>) => {
    const raw = error.response?.data?.message;
    const message = raw ? [raw].flat().join(", ") : error.response ? "Ошибка сервера" : "Нет связи с сервером";
    return new ApiError(message, error.response?.status ?? 0);
};

const emit = (name: string) => {
    if (typeof window !== "undefined") window.dispatchEvent(new Event(name));
};

http.interceptors.response.use(
    (res) => res,
    async (error: AxiosError<{ message?: string | string[] }>) => {
        const config = error.config as Retryable | undefined;
        const url = config?.url ?? "";

        if (error.response?.status === 401 && config && !config._retry && !url.startsWith("/auth/")) {
            config._retry = true;
            if (await refresh()) return http(config);
            emit(SESSION_EXPIRED_EVENT);
        }

        const apiError = toError(error);
        if (apiError.needsVerification) emit(VERIFY_REQUIRED_EVENT);
        return Promise.reject(apiError);
    },
);

export const get = <T>(url: string, config?: AxiosRequestConfig) => http.get<T>(url, config).then((r) => r.data);

export const post = <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    http.post<T>(url, body, config).then((r) => r.data);

export const patch = <T>(url: string, body?: unknown) => http.patch<T>(url, body).then((r) => r.data);

export const put = <T>(url: string, body?: unknown) => http.put<T>(url, body).then((r) => r.data);

export const errorMessage = (e: unknown, fallback = "Что-то пошло не так") =>
    e instanceof Error && e.message ? e.message : fallback;
