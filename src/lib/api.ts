let refreshing: Promise<boolean> | null = null;

// One shared refresh for parallel requests:
// the refresh token is single-use.
export const refresh = () =>
    (refreshing ??= fetch("/api/auth/refresh", { method: "POST" })
        .then((r) => r.ok)
        .catch(() => false)
        .finally(() => (refreshing = null)));

export async function api<T = unknown>(path: string, method = "GET", body?: unknown): Promise<T> {
    const send = () =>
        fetch(`/api${path}`, {
            method,
            headers: body ? { "Content-Type": "application/json" } : undefined,
            body: body ? JSON.stringify(body) : undefined,
        });

    let res = await send();

    if (res.status === 401 && !path.startsWith("/auth/") && (await refresh())) {
        res = await send();
    }

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error([data.message ?? "Ошибка сервера"].flat().join(", "));
    }

    return data;
}
