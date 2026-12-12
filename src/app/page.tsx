import {
    ArrowRightIcon,
    ChatCircleTextIcon,
    CodeIcon,
    LightbulbIcon,
    LockKeyIcon,
    MagnifyingGlassIcon,
    RocketIcon,
    ShieldCheckIcon,
    UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Metadata } from "next";

import Reveal from "@/components/ui/Reveal";
import { createMetadata } from "@/lib/seo";

import Hero from "./ui/Hero";

export const metadata: Metadata = createMetadata({
    title: "Платформа для внедрения ИИ в бизнес",
    description:
        "Опишите задачу — ИИ предложит решения с ценой и сроком, мы найдём проверенного исполнителя, а оплата останется на эскроу до приёмки работы.",
    path: "/",
});

const steps = [
    {
        icon: ChatCircleTextIcon,
        title: "Опишите задачу",
        text: "Ответьте на несколько вопросов. ИИ уточнит детали, как опытный консультант.",
    },
    {
        icon: LightbulbIcon,
        title: "Выберите решение",
        text: "Получите 2–3 варианта с понятной целью, ценой, сроком и техническим заданием.",
    },
    {
        icon: MagnifyingGlassIcon,
        title: "Мы найдём исполнителя",
        text: "Подбираем верифицированного специалиста по навыкам и рейтингу.",
    },
    {
        icon: RocketIcon,
        title: "Примите результат",
        text: "Оплата хранится на эскроу и уходит исполнителю только после вашей приёмки.",
    },
];

const guarantees = [
    {
        icon: LockKeyIcon,
        title: "Эскроу-оплата",
        text: "Деньги защищены, пока вы не приняли работу.",
    },
    {
        icon: ShieldCheckIcon,
        title: "Проверка результата",
        text: "Каждый архив проходит антивирус и проверку качества до того, как попадёт к вам.",
    },
    {
        icon: UsersThreeIcon,
        title: "Верифицированные исполнители",
        text: "Работаем с самозанятыми, ИП и компаниями. Рейтинг растёт за качество и сроки.",
    },
    {
        icon: CodeIcon,
        title: "Компенсация за просрочку",
        text: "Если исполнитель задерживает сдачу, вы получаете часть суммы обратно.",
    },
];

export default function Home() {
    return (
        <main className="flex-1 overflow-hidden">
            <Hero />

            <section id="how" className="border-y border-white/8 bg-white/2 px-6 py-24">
                <div className="mx-auto max-w-7xl">
                    <Reveal>
                        <p className="eyebrow">Как это работает</p>
                        <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
                            От проблемы до готового решения за четыре шага.
                        </h2>
                    </Reveal>

                    <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {steps.map(({ icon: Icon, title, text }, i) => (
                            <Reveal key={title} delay={i * 0.08}>
                                <div className="card group h-full p-6 transition hover:-translate-y-1 hover:border-accent/40">
                                    <div className="flex items-center justify-between">
                                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                            <Icon size={24} weight="duotone" />
                                        </span>
                                        <span className="font-mono text-xs text-white/20">
                                            0{i + 1}
                                        </span>
                                    </div>
                                    <h3 className="mt-8 text-lg font-semibold">{title}</h3>
                                    <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-24">
                <Reveal>
                    <p className="eyebrow">Почему 180%</p>
                    <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
                        Бизнесу спокойно. Специалистам честно.
                    </h2>
                </Reveal>

                <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
                    {guarantees.map(({ icon: Icon, title, text }, i) => (
                        <Reveal key={title} delay={i * 0.06}>
                            <div className="flex gap-5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-accent">
                                    <Icon size={24} weight="duotone" />
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold">{title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="px-6 pb-24">
                <Reveal className="relative mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
                    <div className="card relative overflow-hidden p-8 sm:p-10">
                        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-[90px]" />
                        <p className="eyebrow">Для бизнеса</p>
                        <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                            Есть рутина, которую пора автоматизировать?
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-muted">
                            Расскажите о ней — получите варианты решения с ценой и сроком.
                        </p>
                        <Link href="/auth?role=business" className="btn mt-8">
                            Описать задачу <ArrowRightIcon size={18} weight="bold" />
                        </Link>
                    </div>
                    <div className="card relative overflow-hidden p-8 sm:p-10">
                        <p className="eyebrow">Для IT-специалистов</p>
                        <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                            Хотите стабильный поток заказов на ИИ?
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-muted">
                            Пройдите бриф и верификацию, а мы подберём задачи под ваши навыки.
                        </p>
                        <Link href="/auth?role=specialist" className="btn-outline mt-8">
                            Стать исполнителем <ArrowRightIcon size={18} />
                        </Link>
                    </div>
                </Reveal>
            </section>

            <section className="border-t border-white/8 px-6 py-20 text-center">
                <Reveal>
                    <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                        Посмотрите, что уже сделано.
                    </h2>
                    <Link href="/portfolio" className="btn-outline mt-8">
                        Смотреть кейсы <ArrowRightIcon size={18} />
                    </Link>
                </Reveal>
            </section>
        </main>
    );
}
