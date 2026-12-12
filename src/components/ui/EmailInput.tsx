"use client";

import type { InputHTMLAttributes } from "react";

import { EMAIL_PATTERN, cleanEmail } from "@/lib/validation";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> & {
    value: string;
    onChange: (value: string) => void;
};

export default function EmailInput({ value, onChange, className = "field", ...rest }: Props) {
    return (
        <input
            required
            autoComplete="email"
            maxLength={254}
            pattern={EMAIL_PATTERN}
            title="Адрес вида name@company.ru"
            {...rest}
            className={className}
            type="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={value}
            onChange={(e) => onChange(cleanEmail(e.target.value))}
        />
    );
}
