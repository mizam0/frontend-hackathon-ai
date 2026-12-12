import {
    Article,
    Code,
    FileText,
    Handshake,
    LockKey,
    ArrowCounterClockwise,
} from "@phosphor-icons/react/dist/ssr";

import type { DocIcon } from "@/data/documents";

const icons = {
    offer: FileText,
    privacy: LockKey,
    agreement: Article,
    specialists: Code,
    customers: Handshake,
    refund: ArrowCounterClockwise,
} as const;

export function DocIconView({ name, size = 22 }: { name: DocIcon; size?: number }) {
    const Icon = icons[name];
    return <Icon size={size} weight="duotone" />;
}
