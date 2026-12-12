"use client";

import RequireAuth from "@/components/auth/RequireAuth";
import { useAuth } from "@/components/providers/AuthProvider";

import BusinessCabinet from "./business/BusinessCabinet";
import SpecialistCabinet from "./specialist/SpecialistCabinet";

export default function ProfileView() {
    return (
        <RequireAuth>
            <Switch />
        </RequireAuth>
    );
}

function Switch() {
    const { user } = useAuth();
    if (!user) return null;
    return user.role === "BUSINESS" ? <BusinessCabinet /> : <SpecialistCabinet />;
}
