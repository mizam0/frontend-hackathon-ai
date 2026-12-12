import { ArrowDown } from "@phosphor-icons/react/dist/ssr";

import Reveal from "@/components/ui/Reveal";

const stats = [
    ["03", "Участника команды"],
    ["5+", "Лет опыта в IT"],
    ["10+", "Технологических направлений"],
    ["∞", "Идей для реализации"],
];

export default function AboutHero() {
    return (
        <section className="relative mx-auto max-w-7xl px-6 pt-24 pb-24 sm:pt-32 sm:pb-32">
            <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-125 w-175 -translate-x-1/2 rounded-full bg-accent/7 blur-[150px]" />

            <Reveal className="max-w-4xl">
                <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-accent/20 bg-accent/6 px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
                    Команда · КубГУ · IT
                </p>

                <h1 className="mt-8 text-5xl leading-[1.08] font-bold tracking-tight sm:text-7xl lg:text-8xl">
                    Мы создаём
                    <span className="block text-accent">технологии.</span>
                </h1>

                <p className="mt-9 max-w-2xl text-base leading-8 text-white/50 sm:text-lg">
                    Мы — команда студентов Кубанского государственного университета, объединённых интересом к
                    информационным технологиям, разработке программного обеспечения и искусственному интеллекту. Нас
                    объединяет желание не просто изучать технологии, а применять их для создания реальных продуктов и
                    решения практических задач.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <a href="#team" className="btn px-7 py-4">
                        Познакомиться с командой <ArrowDown size={18} weight="bold" />
                    </a>
                    <a href="#approach" className="btn-outline px-7 py-4">
                        О нашем подходе
                    </a>
                </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-24 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
                {stats.map(([value, label]) => (
                    <div key={label}>
                        <p className="text-4xl font-bold tracking-tight text-accent">{value}</p>
                        <p className="mt-2 text-xs text-white/35 sm:text-sm">{label}</p>
                    </div>
                ))}
            </Reveal>
        </section>
    );
}
