import { agreement } from "./docs/agreement";
import { contentRules } from "./docs/content";
import { cookies } from "./docs/cookies";
import { offer } from "./docs/offer";
import { payments, refunds } from "./docs/payments";
import { privacy } from "./docs/privacy";
import { customerRules, specialistRules } from "./docs/rules";

import type { Doc } from "./docs/core";

export type { Doc, DocBlock, DocIcon, DocSection } from "./docs/core";

export const documents: Doc[] = [
    offer,
    agreement,
    privacy,
    cookies,
    specialistRules,
    customerRules,
    payments,
    refunds,
    contentRules,
];

export const getDoc = (slug: string) => documents.find((d) => d.slug === slug);
