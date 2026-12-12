export type PublicReview = {
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string;
    allowContact: boolean;
    contactPhone: string | null;
    business: { companyName: string | null };
};

export type Page<T> = { items: T[]; total: number };

export type CreateReview = {
    orderId: string;
    rating: number;
    comment?: string;
    allowContact: boolean;
    contactPhone?: string;
};
