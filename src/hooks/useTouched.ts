import { useState } from "react";

export function useTouched() {
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [submitted, setSubmitted] = useState(false);

    return {
        show: (key: string) => submitted || !!touched[key],
        touch: (key: string) => setTouched((t) => (t[key] ? t : { ...t, [key]: true })),
        submit: () => setSubmitted(true),
    };
}
