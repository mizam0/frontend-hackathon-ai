export type PublicReview = {
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string;
    contactPhone: string | null;
    business: { companyName: string | null };
};

export type OrderReview = {
    id: string;
    rating: number;
    comment: string | null;
    approved: boolean;
    createdAt: string;
    allowContact: boolean;
    contactPhone: string | null;
};

export type Page<T> = { items: T[]; total: number };

export type CreateReview = {
    orderId: string;
    rating: number;
    comment?: string;
    allowContact: boolean;
    contactPhone?: string;
};
