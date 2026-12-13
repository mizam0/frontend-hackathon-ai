"use client";

import { useState } from "react";

// Формула и константы совпадают с бэкендом (business-briefs/pricing.ts, app.config.ts)
const MIN_PRICE = 3000;
const PRICE_PER_COMPLEXITY = 150000;
const TRAINING_SURCHARGE = 5000;
const COMMISSION_RATE = 0.2;

const fmt = (n: number) => `${Math.round(n).toLocaleString("ru-RU")} ₽`;

const levelLabel = (d: number) => {
    if (d < 0.3) return "простой скрипт или автоматизация";
    if (d < 0.6) return "типовая интеграция";
    if (d < 0.9) return "система с несколькими интеграциями";
    return "сложная система";
};

export default function PriceCalculator() {
    const [difficulty, setDifficulty] = useState(0.5);
    const [training, setTraining] = useState(false);

    const solution = Math.round((MIN_PRICE + difficulty * PRICE_PER_COMPLEXITY) / 100) * 100;
    const platform = Math.round(solution * COMMISSION_RATE);
    const specialist = solution - platform;
    const total = solution + (training ? TRAINING_SURCHARGE : 0);

    return (
        <div className="card p-6 sm:p-8">
            <div className="flex items-baseline justify-between">
                <label htmlFor="difficulty" className="text-sm font-medium">
                    Сложность задачи
                </label>
                <span className="font-mono text-sm text-accent">{difficulty.toFixed(2)}</span>
            </div>
            <input
                id="difficulty"
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value))}
                className="mt-4 w-full accent-[#9eff00]"
            />
            <p className="mt-2 text-xs text-white/40">{levelLabel(difficulty)}</p>

            <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm text-white/70">
                <input
                    type="checkbox"
                    checked={training}
                    onChange={(e) => setTraining(e.target.checked)}
                    className="h-4 w-4 accent-[#9eff00]"
                />
                Добавить обучение сотрудника (+{fmt(TRAINING_SURCHARGE)})
            </label>

            <dl className="mt-8 space-y-3 border-t border-white/8 pt-6 text-sm">
                <div className="flex justify-between text-white/55">
                    <dt>Цена решения</dt>
                    <dd>{fmt(solution)}</dd>
                </div>
                <div className="flex justify-between text-white/55">
                    <dt>Доля исполнителя (80%)</dt>
                    <dd>{fmt(specialist)}</dd>
                </div>
                <div className="flex justify-between text-white/55">
                    <dt>Комиссия платформы (20%)</dt>
                    <dd>{fmt(platform)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-white/8 pt-4">
                    <dt className="font-semibold">Итого к оплате</dt>
                    <dd className="text-2xl font-bold text-accent">{fmt(total)}</dd>
                </div>
            </dl>
        </div>
    );
}
