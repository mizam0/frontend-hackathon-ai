import type { Skill } from "./skill";
import type { VerificationStatus, Verification } from "./verification";

export type Role = "BUSINESS" | "SPECIALIST";

export type User = {
    id: string;
    email: string;
    name: string | null;
    phone: string | null;
    role: Role;
    about: string;
    emailVerified: boolean;
    createdAt: string;
    hasPassword?: boolean;
    verified?: boolean;
    businessProfile?: BusinessProfile | null;
    specialistProfile?: SpecialistProfile | null;
};

export type BusinessProfile = {
    id: string;
    companyName: string | null;
    contactInfo: string | null;
};

export type SpecialistProfile = {
    id: string;
    isBanned: boolean;
    isAvailable: boolean;
    verificationStatus: VerificationStatus;
    coefficient: number;
    completedOrders: number;
    skipCounter: number;
    skills?: { level: number; skill: Skill }[];
    verification?: Verification | null;
};

export type CoefficientHistoryItem = {
    orderId: string;
    delta: number;
    before: number;
    after: number;
    reason: string;
    createdAt: string;
};

export type CoefficientInfo = {
    coefficient: number;
    completedOrders: number;
    history: CoefficientHistoryItem[];
};

export type QuickStartResult = { needCode: boolean; role: Role };
