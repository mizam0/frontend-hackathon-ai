export type VerificationStatus = "NONE" | "PENDING" | "APPROVED" | "REJECTED";

export type LegalForm = "SELF_EMPLOYED" | "SOLE_PROPRIETOR" | "LLC" | "JSC";

export type Verification = {
    status: VerificationStatus;
    legalForm: LegalForm;
    rejectReason?: string | null;
    fullName?: string | null;
    inn?: string | null;
    ogrn?: string | null;
    kpp?: string | null;
    companyName?: string | null;
    legalAddress?: string | null;
    bankName?: string | null;
    bik?: string | null;
    accountNumber?: string | null;
    corrAccount?: string | null;
    phoneForPayout?: string | null;
};

export type VerificationState = {
    verificationStatus: VerificationStatus;
    verification: Verification | null;
};

export type VerificationForm = Partial<Omit<Verification, "status" | "rejectReason">> & {
    legalForm: LegalForm;
};
