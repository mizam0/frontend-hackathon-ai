"use client";

import { useEffect, useState } from "react";

export function useCountdown(until: string | null | undefined) {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        if (!until) return;
        const t = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(t);
    }, [until]);

    return until ? Math.max(0, new Date(until).getTime() - now) : 0;
}
