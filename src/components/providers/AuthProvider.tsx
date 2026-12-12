"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { authApi } from "@/api/auth";
import { usersApi } from "@/api/users";
import { SESSION_EXPIRED_EVENT, VERIFY_REQUIRED_EVENT, refresh } from "@/lib/api";
import type { Role, User } from "@/types/user";

interface AuthContextType {
    user: User | null;
    role: Role | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    isVerified: boolean;
    verifyOpen: boolean;
    openVerify: () => void;
    closeVerify: () => void;
    reload: () => Promise<User | null>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [verifyOpen, setVerifyOpen] = useState(false);

    const reload = useCallback(async () => {
        try {
            let me: User;
            try {
                me = await authApi.me();
            } catch {
                if (!(await refresh())) throw new Error("no session");
                me = await authApi.me();
            }
            const full = await usersApi.me().catch(() => null);
            const merged = { ...me, ...(full ?? {}) } as User;
            setUser(merged);
            return merged;
        } catch {
            setUser(null);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const logout = useCallback(async () => {
        await authApi.logout().catch(() => null);
        setUser(null);
    }, []);

    useEffect(() => {
        reload();
    }, [reload]);

    useEffect(() => {
        const onVerify = () => setVerifyOpen(true);
        const onExpired = () => setUser(null);
        window.addEventListener(VERIFY_REQUIRED_EVENT, onVerify);
        window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
        return () => {
            window.removeEventListener(VERIFY_REQUIRED_EVENT, onVerify);
            window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
        };
    }, []);

    const value = useMemo<AuthContextType>(
        () => ({
            user,
            role: user?.role ?? null,
            isLoading,
            isAuthenticated: !!user,
            isVerified: !!user?.verified,
            verifyOpen,
            openVerify: () => setVerifyOpen(true),
            closeVerify: () => setVerifyOpen(false),
            reload,
            logout,
        }),
        [user, isLoading, verifyOpen, reload, logout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}
