import type { OrderStatus } from "@/types/order";

type Tone = "accent" | "warning" | "danger" | "muted";

export const ORDER_STATUS: Record<OrderStatus, { label: string; tone: Tone; hint: string }> = {
    SOLUTIONS_PENDING: { label: "Выберите решение", tone: "accent", hint: "ИИ подготовил варианты. Выберите подходящий." },
    SEARCHING: { label: "Подбор исполнителя", tone: "accent", hint: "Ищем специалиста под ваш заказ." },
    AWAITING_SPECIALIST: { label: "Ждём исполнителя", tone: "accent", hint: "Предложение отправлено специалисту." },
    PRICE_REVIEW: { label: "Согласование цены", tone: "warning", hint: "Специалист предложил свои условия, модератор их проверяет." },
    AWAITING_BUSINESS_CONFIRM: { label: "Подтвердите условия", tone: "warning", hint: "Условия заказа изменились. Нужно ваше подтверждение." },
    AWAITING_PAYMENT: { label: "Ожидает оплаты", tone: "warning", hint: "Внесите оплату на эскроу, чтобы работа началась." },
    PAYMENT_OVERDUE: { label: "Оплата просрочена", tone: "danger", hint: "Оплатите в льготный период, иначе заказ встанет на паузу." },
    PAUSED: { label: "На паузе", tone: "muted", hint: "Заказ приостановлен. Его можно возобновить." },
    IN_PROGRESS: { label: "В разработке", tone: "accent", hint: "Исполнитель работает над решением." },
    DELIVERY_CHECK: { label: "Проверка сдачи", tone: "accent", hint: "Проверяем архив на вирусы и качество." },
    AWAITING_BUSINESS_REVIEW: { label: "Ждёт вашей приёмки", tone: "warning", hint: "Результат готов. Примите работу или верните на доработку." },
    REVISION: { label: "На доработке", tone: "warning", hint: "Исполнитель дорабатывает решение." },
    DISPUTED: { label: "Спор", tone: "danger", hint: "Заказ рассматривает администратор." },
    TRAINING: { label: "Обучение сотрудника", tone: "accent", hint: "Организуем обучение вашего сотрудника." },
    COMPLETED: { label: "Завершён", tone: "muted", hint: "Заказ выполнен." },
    NEEDS_ADMIN: { label: "Разбирается администратор", tone: "danger", hint: "Мы вмешались, чтобы всё решить." },
    CANCELLED: { label: "Отменён", tone: "muted", hint: "Заказ отменён." },
};

// Те же статусы глазами исполнителя
export const SPECIALIST_ORDER_STATUS: Record<OrderStatus, { label: string; tone: Tone; hint: string }> = {
    SOLUTIONS_PENDING: { label: "Подготовка", tone: "muted", hint: "Заказчик ещё выбирает решение." },
    SEARCHING: { label: "Подбор исполнителя", tone: "muted", hint: "Заказ ищет исполнителя." },
    AWAITING_SPECIALIST: { label: "Ждёт вашего ответа", tone: "accent", hint: "Примите заказ, оспорьте условия или откажитесь." },
    PRICE_REVIEW: { label: "Оспаривание на рассмотрении", tone: "warning", hint: "Модератор рассматривает ваши условия." },
    AWAITING_BUSINESS_CONFIRM: {
        label: "Ждём подтверждения заказчика",
        tone: "warning",
        hint: "Заказчик должен подтвердить новые условия. После этого он внесёт оплату.",
    },
    AWAITING_PAYMENT: {
        label: "Ждём оплату от заказчика",
        tone: "warning",
        hint: "Работу можно начинать, когда заказчик внесёт деньги на эскроу. После этого здесь появится форма сдачи.",
    },
    PAYMENT_OVERDUE: {
        label: "Оплата просрочена",
        tone: "danger",
        hint: "Заказчик не оплатил вовремя, ему дан льготный период. Если не оплатит, заказ встанет на паузу.",
    },
    PAUSED: { label: "На паузе", tone: "muted", hint: "Заказчик не оплатил заказ. Он может возобновить его." },
    IN_PROGRESS: { label: "В работе", tone: "accent", hint: "Деньги на эскроу. Сдайте результат .zip архивом ниже." },
    DELIVERY_CHECK: { label: "Проверка сдачи", tone: "accent", hint: "Архив проверяется на вирусы и качество." },
    AWAITING_BUSINESS_REVIEW: {
        label: "Заказчик проверяет работу",
        tone: "warning",
        hint: "Работа сдана. Ждём приёмки или замечаний.",
    },
    REVISION: { label: "На доработке", tone: "warning", hint: "Заказчик вернул работу. Загрузите исправленную версию ниже." },
    DISPUTED: { label: "Спор по приёмке", tone: "danger", hint: "Спор рассматривает администратор." },
    TRAINING: { label: "Обучение сотрудника", tone: "accent", hint: "Работа принята. Идёт обучение сотрудника заказчика." },
    COMPLETED: { label: "Завершён", tone: "muted", hint: "Заказ выполнен." },
    NEEDS_ADMIN: { label: "Разбирается администратор", tone: "danger", hint: "Администратор занимается заказом." },
    CANCELLED: { label: "Отменён", tone: "muted", hint: "Заказ отменён." },
};

export const FINISHED: OrderStatus[] = ["COMPLETED", "CANCELLED"];
export const isFinished = (s: OrderStatus) => FINISHED.includes(s);

export const TONE_CLASS: Record<Tone, string> = {
    accent: "border-accent/30 bg-accent/10 text-accent",
    warning: "border-warning/30 bg-warning/10 text-warning",
    danger: "border-danger/30 bg-danger/10 text-danger",
    muted: "border-white/10 bg-white/5 text-white/50",
};

// Six customer-facing stages used by the stepper
export const STAGES = [
    "Решение",
    "Подбор команды",
    "Эскроу-оплата",
    "Разработка",
    "Модерация и проверка",
    "Приёмка и обучение",
] as const;

export function stageIndex(s: OrderStatus): number {
    switch (s) {
        case "SOLUTIONS_PENDING":
            return 0;
        case "SEARCHING":
        case "AWAITING_SPECIALIST":
        case "PRICE_REVIEW":
            return 1;
        case "AWAITING_BUSINESS_CONFIRM":
        case "AWAITING_PAYMENT":
        case "PAYMENT_OVERDUE":
        case "PAUSED":
            return 2;
        case "IN_PROGRESS":
        case "REVISION":
            return 3;
        case "DELIVERY_CHECK":
        case "DISPUTED":
        case "NEEDS_ADMIN":
            return 4;
        case "AWAITING_BUSINESS_REVIEW":
        case "TRAINING":
            return 5;
        case "COMPLETED":
            return 6;
        default:
            return 0;
    }
}
