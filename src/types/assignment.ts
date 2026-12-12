import type { Money, OrderStatus } from "./order";

export type AssignmentStatus =
    | "OFFERED"
    | "ACCEPTED"
    | "DECLINED"
    | "SKIPPED"
    | "DISPUTING"
    | "CANCELLED"
    | "REPLACED"
    | "EXPIRED";

export type DisputeStatus = "PENDING" | "ADJUSTED" | "REJECTED";

export type PriceDispute = {
    status: DisputeStatus;
    proposedPrice: Money | null;
    proposedDays: number | null;
    reason: string;
    finalPrice: Money | null;
    finalDays: number | null;
    moderatorNote: string | null;
};

export type Assignment = {
    id: string;
    status: AssignmentStatus;
    price: Money;
    deadlineDays: number;
    offeredAt: string;
    expiresAt: string;
    disputeUntil: string;
    respondedAt: string | null;
    declineReason: string | null;
    dispute: PriceDispute | null;
    order: {
        id: string;
        status: OrderStatus;
        title: string | null;
        technicalSpec: string | null;
        skillSlugs: string[];
        deadlineAt: string | null;
        latePenaltyPercent: number;
    };
};
