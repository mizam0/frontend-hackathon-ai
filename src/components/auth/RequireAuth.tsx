"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { useAuth } from "@/components/providers/AuthProvider";
import Spinner from "@/components/ui/Spinner";
import type { Role } from "@/types/user";

type Props = {
    children: ReactNode;
    roles?: Role[];
};

export default function RequireAuth({ children, roles }: Props) {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const forbidden = !!user && !!roles && !roles.includes(user.role);

    useEffect(() => {
        if (isLoading) return;
        if (!user) router.replace(`/auth?next=${encodeURIComponent(pathname)}`);
        else if (forbidden) router.replace("/forbidden");
    }, [isLoading, user, forbidden, router, pathname]);

    if (isLoading || !user || forbidden) return <Spinner full />;

    return <>{children}</>;
}
