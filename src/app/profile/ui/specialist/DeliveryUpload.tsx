"use client";

import { UploadSimple } from "@phosphor-icons/react";
import axios from "axios";
import { useRef, useState } from "react";

import { deliveriesApi } from "@/api/orders";
import { errorMessage } from "@/lib/api";
import { formatBytes } from "@/lib/format";

export default function DeliveryUpload({ orderId, onDone }: { orderId: string; onDone: () => void }) {
    const input = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [comment, setComment] = useState("");
    const [progress, setProgress] = useState(0);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [sent, setSent] = useState(false);

    const pick = (f: File | null) => {
        setError("");
        if (f && !f.name.toLowerCase().endsWith(".zip")) {
            setError("Нужен архив в формате .zip");
            return;
        }
        setFile(f);
    };

    const send = async () => {
        if (!file) return;
        setBusy(true);
        setError("");
        setProgress(0);
        try {
            const up = await deliveriesApi.uploadUrl(orderId, file.name, file.size);
            await axios.put(up.uploadUrl, file, {
                headers: up.headers,
                onUploadProgress: (e) => setProgress(e.total ? Math.round((e.loaded / e.total) * 100) : 0),
            });
            await deliveriesApi.submit(up.deliveryId, comment.trim());
            setSent(true);
            onDone();
        } catch (e) {
            setError(errorMessage(e, "Не удалось загрузить архив"));
        } finally {
            setBusy(false);
        }
    };

    if (sent) {
        return (
            <div className="rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-accent">
                Работа отправлена. Архив проходит проверку на вирусы и качество.
            </div>
        );
    }

    return (
        <div className="space-y-4 border-t border-white/10 pt-6">
            <p className="font-semibold">Сдать работу</p>

            <button
                type="button"
                onClick={() => input.current?.click()}
                className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-white/15 p-6 text-sm text-white/50 transition hover:border-accent/50 hover:text-white"
            >
                <UploadSimple size={26} />
                {file ? `${file.name} · ${formatBytes(file.size)}` : "Выберите .zip архив"}
            </button>
            <input
                ref={input}
                type="file"
                accept=".zip,application/zip"
                className="hidden"
                onChange={(e) => pick(e.target.files?.[0] ?? null)}
            />

            <textarea
                className="field resize-none"
                rows={3}
                maxLength={10000}
                placeholder="Комментарий для заказчика (минимум 10 символов)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
            />

            {busy && (
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full bg-accent transition-all" style={{ width: `${progress}%` }} />
                </div>
            )}
            {error && <p className="text-sm text-danger">{error}</p>}

            <button className="btn" disabled={busy || !file || comment.trim().length < 10} onClick={send}>
                {busy ? `Загружаем… ${progress}%` : "Отправить"}
            </button>
        </div>
    );
}
