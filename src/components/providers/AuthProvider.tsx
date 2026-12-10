"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import { refresh } from "@/lib/api";

interface AuthContextType {
    isLoading: boolean;
    isAuthenticated: boolean;
    refreshAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const refreshAuth = useCallback(async () => {
        setIsLoading(true);

        try {
            const success = await refresh();
            setIsAuthenticated(success);
            return success;
        } catch {
            setIsAuthenticated(false);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshAuth();
    }, [refreshAuth]);

    return (
        <AuthContext.Provider
            value={{
                isLoading,
                isAuthenticated,
                refreshAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}
