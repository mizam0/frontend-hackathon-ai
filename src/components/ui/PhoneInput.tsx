"use client";

import type { InputHTMLAttributes } from "react";

import { PHONE_PLACEHOLDER, formatPhone } from "@/lib/validation";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> & {
    value: string;
    onChange: (value: string) => void;
};

export default function PhoneInput({ value, onChange, className = "field", ...rest }: Props) {
    return (
        <input
            placeholder={PHONE_PLACEHOLDER}
            autoComplete="tel"
            {...rest}
            className={className}
            type="tel"
            inputMode="tel"
            value={value}
            onChange={(e) => onChange(formatPhone(e.target.value))}
        />
    );
}
