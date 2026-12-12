import { Suspense } from "react";

import Spinner from "@/components/ui/Spinner";
import { createMetadata } from "@/lib/seo";

import AuthForm from "./ui/AuthForm";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
    title: "Вход и регистрация",
    description: "Оставьте почту, расскажите о задаче или навыках, и платформа 180% подберёт решение или заказ.",
    path: "/auth",
});

export default function AuthPage() {
    return (
        <Suspense fallback={<Spinner full />}>
            <AuthForm />
        </Suspense>
    );
}
