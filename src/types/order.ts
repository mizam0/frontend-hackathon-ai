import type { OrderReview } from "./review";

export type OrderStatus =
    | "SOLUTIONS_PENDING"
    | "SEARCHING"
    | "AWAITING_SPECIALIST"
    | "PRICE_REVIEW"
    | "AWAITING_BUSINESS_CONFIRM"
    | "AWAITING_PAYMENT"
    | "PAYMENT_OVERDUE"
    | "PAUSED"
    | "IN_PROGRESS"
    | "DELIVERY_CHECK"
    | "AWAITING_BUSINESS_REVIEW"
    | "REVISION"
    | "DISPUTED"
    | "TRAINING"
    | "COMPLETED"
    | "NEEDS_ADMIN"
    | "CANCELLED";

export type Money = string | number;

export type OrderListItem = {
    id: string;
    status: OrderStatus;
    title: string | null;
    price: Money | null;
    deadlineAt: string | null;
    createdAt: string;
    paymentDueAt: string | null;
    latePenaltyPercent: number;
};

export type OrderEvent = {
    type: string;
    message: string;
    createdAt: string;
};

export type DeliveryStatus =
    | "UPLOADING"
    | "SCANNING"
    | "AI_CHECK"
    | "AI_FAILED"
    | "READY_FOR_BUSINESS"
    | "ACCEPTED"
    | "REJECTED"
    | "INFECTED";

export type Delivery = {
    id: string;
    orderId: string;
    attempt: number;
    status: DeliveryStatus;
    fileName: string;
    sizeBytes: number;
    comment: string | null;
    rejectReason: string | null;
    createdAt: string;
};

export type OrderSolutionBrief = {
    id: string;
    title: string;
    price: Money;
    deadlineDays: number;
};

export type OrderDetail = OrderListItem & {
    briefId?: string;
    technicalSpec: string | null;
    difficulty: number | null;
    skillSlugs: string[];
    deadlineDays: number | null;
    needTraining: boolean;
    trainingSurcharge: Money;
    paidAt: string | null;
    completedAt: string | null;
    paymentGraceUntil: string | null;
    confirmUntil: string | null;
    events: OrderEvent[];
    deliveries: Delivery[];
    specialist: { displayName: string; coefficient: number } | null;
    brief: { solutions: OrderSolutionBrief[] } | null;
    review: OrderReview | null;
    lateCompensation?: Money | null;
    compensationPaid?: boolean;
};

export type UploadUrl = {
    deliveryId: string;
    uploadUrl: string;
    method: "PUT";
    headers: Record<string, string>;
    expiresInSeconds: number;
};
