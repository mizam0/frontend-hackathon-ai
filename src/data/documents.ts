export type DocIcon = "offer" | "privacy" | "agreement" | "specialists" | "customers" | "refund";

export type Doc = {
    slug: string;
    icon: DocIcon;
    title: string;
    description: string;
    updated: string;
    sections: { heading: string; text: string }[];
};

const lorem =
    "Текст документа будет добавлен позже. Это заглушка: она показывает, как будет выглядеть раздел. Здесь могут быть условия, определения, права и обязанности сторон, порядок расчётов и ответственность.";

const sections = (...headings: string[]) => headings.map((heading) => ({ heading, text: lorem }));

// Placeholder content: replace with real texts
export const documents: Doc[] = [
    {
        slug: "offer",
        icon: "offer",
        title: "Публичная оферта",
        description: "Условия, на которых платформа предоставляет свои услуги.",
        updated: "2026-01-01",
        sections: sections("1. Общие положения", "2. Предмет оферты", "3. Порядок акцепта", "4. Стоимость и расчёты", "5. Ответственность сторон"),
    },
    {
        slug: "privacy",
        icon: "privacy",
        title: "Политика конфиденциальности",
        description: "Какие данные мы собираем и как их защищаем.",
        updated: "2026-01-01",
        sections: sections("1. Какие данные мы собираем", "2. Цели обработки", "3. Хранение и защита", "4. Передача третьим лицам", "5. Права пользователя"),
    },
    {
        slug: "agreement",
        icon: "agreement",
        title: "Пользовательское соглашение",
        description: "Правила использования сайта и личного кабинета.",
        updated: "2026-01-01",
        sections: sections("1. Термины", "2. Регистрация и аккаунт", "3. Права и обязанности", "4. Интеллектуальная собственность", "5. Изменение условий"),
    },
    {
        slug: "specialist-rules",
        icon: "specialists",
        title: "Правила для специалистов",
        description: "Верификация, принятие заказов, сдача работ и дисциплина.",
        updated: "2026-01-01",
        sections: sections("1. Верификация", "2. Принятие заказов", "3. Сроки и сдача", "4. Предупреждения и блокировка", "5. Выплаты"),
    },
    {
        slug: "customer-rules",
        icon: "customers",
        title: "Правила для заказчиков",
        description: "Как оформлять заказ, платить через эскроу и принимать работу.",
        updated: "2026-01-01",
        sections: sections("1. Оформление заказа", "2. Эскроу-оплата", "3. Приёмка результата", "4. Доработки и споры", "5. Обучение сотрудников"),
    },
    {
        slug: "refunds",
        icon: "refund",
        title: "Возвраты и компенсации",
        description: "Когда возвращаются деньги и как считается компенсация за просрочку.",
        updated: "2026-01-01",
        sections: sections("1. Основания для возврата", "2. Порядок обращения", "3. Компенсация за просрочку", "4. Сроки возврата"),
    },
];

export const getDoc = (slug: string) => documents.find((d) => d.slug === slug);
