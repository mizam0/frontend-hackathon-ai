import Reveal from "@/components/ui/Reveal";

const items = [
    ["01", "Разработка", "Создаём программные продукты и приложения."],
    ["02", "Инженерия", "Работаем с алгоритмами и техническими системами."],
    ["03", "Исследования", "Изучаем новые технологии и возможности их применения."],
    ["04", "Командная работа", "Объединяем компетенции для достижения результата."],
];

export default function Approach() {
    return (
        <section id="approach" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-28 sm:py-36">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
                <Reveal>
                    <p className="eyebrow">Наш подход</p>
                    <h2 className="mt-5 text-4xl leading-tight font-bold sm:text-5xl">
                        Не просто изучать.
                        <span className="block text-white/35">Создавать и внедрять.</span>
                    </h2>
                    <p className="mt-7 text-sm leading-8 text-white/45">
                        Мы считаем, что настоящий профессиональный рост происходит тогда, когда знания применяются на
                        практике. Поэтому мы самостоятельно разрабатываем проекты, экспериментируем с технологиями,
                        изучаем новые инструменты и ищем способы применять их для решения реальных задач.
                    </p>
                    <p className="mt-5 text-sm leading-8 text-white/45">
                        Наш опыт охватывает веб-разработку, серверную архитектуру, робототехнику, игровые приложения и
                        искусственный интеллект. Мы постоянно расширяем свои компетенции и стремимся создавать решения,
                        которые имеют практическую ценность.
                    </p>
                </Reveal>

                <div className="grid grid-cols-2 gap-3">
                    {items.map(([n, title, text], i) => (
                        <Reveal key={n} delay={i * 0.08}>
                            <div className="card h-full p-5 transition hover:border-accent/30 sm:p-7">
                                <span className="text-xs text-accent">{n}</span>
                                <h3 className="mt-8 text-lg font-semibold">{title}</h3>
                                <p className="mt-3 text-xs leading-6 text-white/40">{text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
