export type Warn = {
    note: string;
    createdAt: string;
    expiresAt: string;
    orderId: string | null;
};

export type Discipline = {
    isBanned: boolean;
    skipCounter: number;
    skipsPerWarn: number;
    warns: Warn[];
    nextAppealAt: string | null;
    appeals: unknown[];
};
