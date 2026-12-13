import {
    Article,
    ArrowCounterClockwise,
    Code,
    Cookie,
    CreditCard,
    FileText,
    Handshake,
    LockKey,
    ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

import type { DocIcon } from "@/data/documents";

const icons = {
    offer: FileText,
    privacy: LockKey,
    agreement: Article,
    specialists: Code,
    customers: Handshake,
    refund: ArrowCounterClockwise,
    cookies: Cookie,
    payments: CreditCard,
    content: ShieldCheck,
} as const;

export function DocIconView({ name, size = 22 }: { name: DocIcon; size?: number }) {
    const Icon = icons[name];
    return <Icon size={size} weight="duotone" />;
}
