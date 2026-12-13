// Типы и константы для юридических документов раздела /info

export type DocIcon =
    | "offer"
    | "privacy"
    | "agreement"
    | "specialists"
    | "customers"
    | "refund"
    | "cookies"
    | "payments"
    | "content";

export type DocBlock =
    | { kind: "p"; text: string }
    | { kind: "h3"; text: string }
    | { kind: "list"; ordered?: boolean; items: string[] }
    | { kind: "table"; head: string[]; rows: string[][] }
    | { kind: "note"; title?: string; text: string };

export type DocSection = {
    heading: string;
    blocks: DocBlock[];
};

export type Doc = {
    slug: string;
    icon: DocIcon;
    title: string;
    description: string;
    updated: string;
    sections: DocSection[];
};

// Хелперы-конструкторы блоков

export const p = (text: string): DocBlock => ({ kind: "p", text });

export const h3 = (text: string): DocBlock => ({ kind: "h3", text });

export const ul = (...items: string[]): DocBlock => ({
    kind: "list",
    items,
});

export const ol = (...items: string[]): DocBlock => ({
    kind: "list",
    ordered: true,
    items,
});

export const table = (head: string[], rows: string[][]): DocBlock => ({
    kind: "table",
    head,
    rows,
});

export const note = (text: string, title?: string): DocBlock =>
    title === undefined
        ? { kind: "note", text }
        : { kind: "note", title, text };

// Константы

export const BRAND = "180%";
export const OPERATOR_NAME = "ИП Магарамов Мизамудин Расимович";
export const OPERATOR_INN = "402916253607";
export const SUPPORT_EMAIL = "mmr-one@bk.ru";
export const DOC_UPDATED = "2026-12-13";
