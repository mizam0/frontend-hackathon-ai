export type Case = {
    id: string;
    industry: string;
    title: string;
    summary: string;
    image: string;
    client: string;
    term: string;
    budget: string;
    stack: string[];
    problem: string;
    solution: string;
    results: { value: string; label: string }[];
};

// Placeholder content: replace with real cases
export const cases: Case[] = [
    {
        id: "sales-assistant",
        industry: "Продажи",
        title: "ИИ-ассистент отдела продаж",
        summary: "Отвечает клиентам в мессенджерах и передаёт менеджеру только горячие заявки.",
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=70",
        client: "Сеть магазинов техники",
        term: "18 дней",
        budget: "240 000 ₽",
        stack: ["Python", "OpenAI", "amoCRM", "Telegram"],
        problem: "Менеджеры тратили до 60% времени на типовые вопросы, а ночные заявки терялись.",
        solution: "Бот на базе LLM знает каталог и условия, квалифицирует лид и создаёт сделку в CRM.",
        results: [
            { value: "−55%", label: "нагрузка на менеджеров" },
            { value: "+23%", label: "конверсия в сделку" },
            { value: "24/7", label: "ответ клиенту" },
        ],
    },
    {
        id: "rag-knowledge-base",
        industry: "Поддержка",
        title: "Поиск по базе знаний (RAG)",
        summary: "Сотрудники получают точные ответы по внутренним регламентам за секунды.",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=70",
        client: "Юридическая компания",
        term: "25 дней",
        budget: "380 000 ₽",
        stack: ["RAG", "pgvector", "FastAPI", "React"],
        problem: "Регламенты лежали в сотнях документов, новички часами искали нужное.",
        solution: "Векторный поиск по документам и ответы со ссылками на источник прямо в рабочем чате.",
        results: [
            { value: "4 сек", label: "вместо 15 минут поиска" },
            { value: "−40%", label: "вопросов наставникам" },
            { value: "98%", label: "ответов со ссылкой" },
        ],
    },
    {
        id: "voice-ai",
        industry: "Колл-центр",
        title: "Голосовой ИИ для входящих звонков",
        summary: "Принимает звонки, записывает на услугу и переводит сложные случаи на оператора.",
        image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=900&q=70",
        client: "Сеть клиник",
        term: "30 дней",
        budget: "520 000 ₽",
        stack: ["Whisper", "TTS", "Asterisk", "Node.js"],
        problem: "В часы пик до трети звонков оставались без ответа, пациенты уходили к конкурентам.",
        solution: "Голосовой агент отвечает сразу, записывает в расписание и синхронизируется с МИС.",
        results: [
            { value: "0%", label: "пропущенных звонков" },
            { value: "−30%", label: "затраты на колл-центр" },
            { value: "+18%", label: "записей в неделю" },
        ],
    },
    {
        id: "analytics-copilot",
        industry: "Аналитика",
        title: "Аналитик по запросу на русском языке",
        summary: "Руководитель задаёт вопрос словами и получает график и вывод без аналитика.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=70",
        client: "Розничная сеть",
        term: "22 дня",
        budget: "310 000 ₽",
        stack: ["Text-to-SQL", "ClickHouse", "Superset", "Python"],
        problem: "Каждый отчёт требовал задачи аналитику и ожидания по 2–3 дня.",
        solution: "Интерфейс переводит вопрос в безопасный SQL, строит график и поясняет результат.",
        results: [
            { value: "2 дня → 1 мин", label: "время получения отчёта" },
            { value: "×5", label: "больше запросов к данным" },
            { value: "100%", label: "доступ только на чтение" },
        ],
    },
    {
        id: "document-ai",
        industry: "Документооборот",
        title: "Разбор договоров и счетов",
        summary: "Извлекает реквизиты и риски из документов и сам заполняет учётную систему.",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=70",
        client: "Логистический оператор",
        term: "20 дней",
        budget: "290 000 ₽",
        stack: ["OCR", "LLM", "1С", "Python"],
        problem: "Бухгалтеры вручную переносили данные из сотен PDF и допускали ошибки.",
        solution: "Распознавание документов, проверка по правилам и выгрузка в 1С с пометкой сомнительных мест.",
        results: [
            { value: "−80%", label: "ручного ввода" },
            { value: "99%", label: "точность реквизитов" },
            { value: "3 ч → 10 мин", label: "обработка пачки" },
        ],
    },
    {
        id: "hr-copilot",
        industry: "HR",
        title: "HR-помощник для отбора резюме",
        summary: "Ранжирует отклики по вакансии и готовит вопросы для интервью.",
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=70",
        client: "IT-аутсорсер",
        term: "15 дней",
        budget: "190 000 ₽",
        stack: ["LLM", "NestJS", "PostgreSQL", "hh.ru API"],
        problem: "На вакансию приходили сотни откликов, рекрутёры не успевали их читать.",
        solution: "Сервис оценивает резюме по критериям вакансии и объясняет оценку, итоговое решение за человеком.",
        results: [
            { value: "−70%", label: "времени на первичный отбор" },
            { value: "×2", label: "скорость закрытия вакансий" },
            { value: "0", label: "потерянных кандидатов" },
        ],
    },
];
