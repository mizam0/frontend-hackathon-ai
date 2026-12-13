import { Metadata } from "next";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import LatestReviews from "@/app/ui/LatestReviews";
import PriceCalculator from "@/app/ui/PriceCalculator";

export const metadata: Metadata = createMetadata({
    title: "Платформа для внедрения ИИ в бизнес",
    description:
        "Найдите проверенных исполнителей для ИИ-проектов: чат-боты, автоматизация, аналитика. Прозрачные условия, безопасные платежи и реальные кейсы.",
    path: "/",
});

// Ключевые цифры платформы
const stats = [
    { value: "3 шага", label: "от задачи до готового решения" },
    { value: "100%", label: "оплата проходит через платформу" },
    { value: "24/7", label: "доступ к проектам и переписке" },
    { value: "0 ₽", label: "за размещение задачи" },
];

// Как это работает
const steps = [
    {
        number: "01",
        title: "Опишите задачу",
        text: "Расскажите, что нужно автоматизировать или улучшить: цели, сроки и ориентировочный бюджет.",
    },
    {
        number: "02",
        title: "Выберите исполнителя",
        text: "Получите отклики от специалистов, сравните опыт, кейсы и условия, затем выберите подходящего.",
    },
    {
        number: "03",
        title: "Получите результат",
        text: "Следите за ходом работ, принимайте этапы и оплачивайте только то, что действительно сдано.",
    },
];

// Направления работ
const directions = [
    {
        title: "Чат-боты и ассистенты",
        text: "Поддержка клиентов, внутренние помощники сотрудников, голосовые и текстовые сценарии.",
    },
    {
        title: "Автоматизация процессов",
        text: "Обработка заявок, документов и писем без ручной рутины, интеграции с CRM и ERP.",
    },
    {
        title: "Аналитика и прогнозы",
        text: "Модели спроса, скоринг, поиск аномалий и дашборды для принятия решений.",
    },
    {
        title: "Компьютерное зрение",
        text: "Распознавание изображений, контроль качества, учёт и распознавание документов.",
    },
    {
        title: "Генерация контента",
        text: "Тексты, описания товаров, изображения и маркетинговые материалы под ваш стиль.",
    },
    {
        title: "Консалтинг и аудит",
        text: "Оценка применимости ИИ, дорожная карта внедрения и расчёт окупаемости.",
    },
];

// Преимущества платформы
const benefits = [
    {
        title: "Безопасные платежи",
        text: "Деньги защищены на платформе и переводятся исполнителю после приёмки работы.",
    },
    {
        title: "Понятные правила",
        text: "Для заказчиков и исполнителей описаны условия, ответственность сторон и порядок споров.",
    },
    {
        title: "Реальные кейсы",
        text: "В портфолио — завершённые проекты с задачей, решением, сроками и цифрами результата.",
    },
    {
        title: "Прозрачная коммуникация",
        text: "Вся переписка и история изменений хранятся в одном месте, ничего не теряется.",
    },
];

// Частые вопросы
const faq = [
    {
        question: "Сколько стоит размещение задачи?",
        answer: "Размещение задачи бесплатно. Вы платите только исполнителю за согласованную работу.",
    },
    {
        question: "Как защищены мои деньги?",
        answer: "Оплата проходит через платформу и передаётся исполнителю после приёмки результата. Подробнее — в разделе про платежи.",
    },
    {
        question: "Что делать, если результат не устроил?",
        answer: "Сначала обсудите правки с исполнителем. Если договориться не удалось, действует процедура разрешения споров из правил платформы.",
    },
    {
        question: "Нужно ли разбираться в ИИ, чтобы начать?",
        answer: "Нет. Достаточно описать бизнес-задачу своими словами — исполнители помогут подобрать подходящее решение.",
    },
];

export default function HomePage() {
    return (
        <main className="mx-auto max-w-6xl px-6 py-16">
            {/* Первый экран */}
            <section className="py-8 sm:py-16">
                <p className="eyebrow">Платформа для внедрения ИИ</p>
                <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
                    Внедряйте ИИ в бизнес <span className="text-accent">с проверенными исполнителями.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-muted">
                    Опишите задачу, получите отклики специалистов и ведите проект от идеи до результата — с
                    безопасной оплатой и понятными правилами для обеих сторон.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link href="/auth?role=business" className="btn px-8 py-4">
                        Разместить задачу →
                    </Link>
                    <Link href="/portfolio" className="btn-outline px-8 py-4">
                        Смотреть кейсы
                    </Link>
                </div>
            </section>

            {/* Ключевые цифры */}
            <section className="grid grid-cols-2 gap-4 py-8 md:grid-cols-4">
                {stats.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/3 p-6">
                        <p className="text-3xl font-bold text-accent">{item.value}</p>
                        <p className="mt-2 text-sm text-muted">{item.label}</p>
                    </div>
                ))}
            </section>

            {/* Как это работает */}
            <section className="py-16">
                <p className="eyebrow">Как это работает</p>
                <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                    Три шага от задачи до результата
                </h2>
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {steps.map((step) => (
                        <div key={step.number} className="rounded-2xl border border-white/10 bg-white/3 p-6">
                            <p className="text-sm font-semibold text-accent">{step.number}</p>
                            <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Калькулятор стоимости */}
            <section className="py-16">
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                    <div>
                        <p className="eyebrow">Калькулятор</p>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                            Оцените стоимость проекта заранее
                        </h2>
                        <p className="mt-5 max-w-lg text-muted">
                            Передвиньте ползунок сложности и посмотрите, из чего складывается цена: доля
                            исполнителя, комиссия платформы и итоговая сумма к оплате.
                        </p>
                    </div>
                    <PriceCalculator />
                </div>
            </section>

            {/* Направления работ */}
            <section className="py-16">
                <p className="eyebrow">Направления</p>
                <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                    Какие задачи можно решить с помощью ИИ
                </h2>
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {directions.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-white/10 bg-white/3 p-6 transition hover:border-white/25"
                        >
                            <h3 className="text-lg font-semibold">{item.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Преимущества */}
            <section className="py-16">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <p className="eyebrow">Почему мы</p>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                            Спокойствие для заказчика, ясность для исполнителя
                        </h2>
                        <p className="mt-5 max-w-lg text-muted">
                            Мы убрали хаос из поиска подрядчиков: условия фиксируются заранее, а оплата и приёмка
                            работ проходят по понятной схеме.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/info/customer-rules" className="btn-outline">
                                Правила для заказчиков
                            </Link>
                            <Link href="/info/payments" className="btn-outline">
                                Как работают платежи
                            </Link>
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {benefits.map((item) => (
                            <div key={item.title} className="rounded-2xl border border-white/10 bg-white/3 p-6">
                                <h3 className="text-base font-semibold">{item.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Последние отзывы */}
            <LatestReviews />

            {/* Кейсы */}
            <section className="py-16">
                <div className="rounded-3xl border border-white/10 bg-white/3 p-8 sm:p-12">
                    <p className="eyebrow">Портфолио</p>
                    <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                        Реальные проекты с результатом в цифрах
                    </h2>
                    <p className="mt-5 max-w-xl text-muted">
                        В каждом кейсе — задача, решение, сроки и бюджет. Так проще понять, чего ждать от
                        собственного проекта.
                    </p>
                    <Link href="/portfolio" className="btn-outline mt-8 inline-flex">
                        Открыть все кейсы
                    </Link>
                </div>
            </section>

            {/* Для исполнителей */}
            <section className="py-16">
                <div className="grid gap-10 rounded-3xl border border-white/10 bg-white/3 p-8 sm:p-12 lg:grid-cols-2">
                    <div>
                        <p className="eyebrow">Для специалистов</p>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                            Находите проекты и растите вместе с платформой
                        </h2>
                        <p className="mt-5 max-w-lg text-muted">
                            Получайте заказы от бизнеса, показывайте свои кейсы и работайте по понятным правилам
                            с гарантированной оплатой за принятые этапы.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link href="/auth?role=specialist" className="btn-outline">
                                Стать исполнителем →
                            </Link>
                            <Link
                                href="/info/specialist-rules"
                                className="inline-flex items-center px-2 py-3 text-sm text-white/55 transition hover:text-white"
                            >
                                Правила для исполнителей
                            </Link>
                        </div>
                    </div>
                    <ul className="space-y-4 text-sm text-muted">
                        <li className="rounded-2xl border border-white/10 p-5">
                            Профиль со специализацией, опытом и кейсами, который видят заказчики.
                        </li>
                        <li className="rounded-2xl border border-white/10 p-5">
                            Отклики на задачи, подходящие под ваши навыки и бюджет.
                        </li>
                        <li className="rounded-2xl border border-white/10 p-5">
                            Выплаты после приёмки этапов и защита в спорных ситуациях.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Частые вопросы */}
            <section className="py-16">
                <p className="eyebrow">FAQ</p>
                <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Частые вопросы</h2>
                <div className="mt-10 grid gap-4 md:grid-cols-2">
                    {faq.map((item) => (
                        <div key={item.question} className="rounded-2xl border border-white/10 bg-white/3 p-6">
                            <h3 className="text-base font-semibold">{item.question}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-8 text-sm text-muted">
                    Остались вопросы? Загляните в{" "}
                    <Link href="/info" className="text-accent underline-offset-4 hover:underline">
                        справочный раздел
                    </Link>
                    .
                </p>
            </section>

            {/* Финальный призыв */}
            <section className="py-16 text-center">
                <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
                    Готовы начать <span className="text-accent">внедрение ИИ?</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-muted">
                    Разместите первую задачу бесплатно и получите отклики специалистов уже сегодня.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link href="/auth?role=business" className="btn px-8 py-4">
                        Разместить задачу
                    </Link>
                    <Link href="/portfolio" className="btn-outline px-8 py-4">
                        Посмотреть кейсы
                    </Link>
                </div>
            </section>
        </main>
    );
}
