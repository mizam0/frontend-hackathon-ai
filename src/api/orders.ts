import { get, post } from "@/lib/api";
import type { OrderDetail, OrderListItem, UploadUrl } from "@/types/order";

export const ordersApi = {
    list: () => get<OrderListItem[]>("/orders"),
    byId: (id: string) => get<OrderDetail>(`/orders/${id}`),
    chooseSolution: (id: string, solutionId: string) =>
        post<unknown>(`/orders/${id}/solution`, { solutionId }),
    pay: (id: string) => post<OrderDetail>(`/orders/${id}/pay`),
    confirmTerms: (id: string, accept: boolean) =>
        post<unknown>(`/orders/${id}/confirm-terms`, { accept }),
    reactivate: (id: string) => post<unknown>(`/orders/${id}/reactivate`),
};

export const deliveriesApi = {
    download: (id: string) => get<{ url: string; fileName: string }>(`/deliveries/${id}/download`),
    accept: (orderId: string) => post<{ ok: boolean }>(`/deliveries/order/${orderId}/accept`),
    reject: (orderId: string, reason: string) =>
        post<{ ok: boolean; status: "REVISION" | "DISPUTED" }>(
            `/deliveries/order/${orderId}/reject`,
            { reason },
        ),
    uploadUrl: (orderId: string, fileName: string, sizeBytes: number) =>
        post<UploadUrl>("/deliveries/upload-url", { orderId, fileName, sizeBytes }),
    submit: (id: string, comment: string) => post<unknown>(`/deliveries/${id}/submit`, { comment }),
};
