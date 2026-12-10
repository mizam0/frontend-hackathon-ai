"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type TeamMember = {
    id: string;
    name: string;
    position: string;
    specialty: string;
    image: string;
    description: string;
    tags: string[];
    education: string;
    experience: string;
    achievements: string[];
    projects: {
        name: string;
        description: string;
        technologies?: string;
        link?: string;
    }[];
    skills: string[];
};

const team: TeamMember[] = [
    {
        id: "mizam",
        name: "Магарамов Мизамудин",
        position: "Основатель · Team Lead",
        specialty: "Full-Stack разработка и архитектура IT-продуктов",
        image: "/images/team/mizam.jpg",
        description:
            "От идеи до работающего продукта. Занимаюсь проектированием архитектуры, разработкой программного обеспечения и организацией командной работы. Интересуюсь практическим применением искусственного интеллекта и созданием технологических решений.",
        tags: ["Full-Stack", "Architecture", "AI", "Management"],
        education:
            "Обучаюсь на третьем курсе Кубанского государственного университета по направлению «Математика и компьютерные науки». Дополнительно изучаю современные технологии разработки программного обеспечения, архитектуру приложений и информационную безопасность.",
        experience:
            "Более пяти лет практического опыта в IT. Начинал с коммерческой Frontend-разработки, затем перешёл к Full-Stack-разработке, управлению проектами и созданию собственных цифровых продуктов.\n\nС ноября 2025 года занимаюсь предпринимательской деятельностью и развитием собственного IT-продукта. Выступаю основателем, техническим архитектором и основным разработчиком De&Play.\n\nРанее работал Frontend-разработчиком и менеджером по развитию продукта, занимался коммерческой веб-разработкой и руководил командой разработки компьютерных игр численностью около 10 человек.",
        achievements: [
            "Создание и развитие собственной цифровой платформы De&Play с нуля.",
            "Более пяти лет практического опыта в коммерческой и самостоятельной разработке.",
            "Формирование и организация работы команды из пяти человек.",
            "Проектирование серверной архитектуры, баз данных и инфраструктуры.",
            "Опыт руководства командами разработки разного масштаба.",
            "Разработка и внедрение ИИ-инструментов для автоматизации модерации контента.",
        ],
        projects: [
            {
                name: "De&Play",
                description:
                    "Собственная платформа для публикации, распространения и продвижения игровых проектов. Разработка охватывает архитектуру, Backend, Frontend, инфраструктуру и развитие продукта.",
                technologies: "Next.js, TypeScript, NestJS, PostgreSQL, Redis, Docker",
                link: "https://de-play.ru/",
            },
            {
                name: "ИИ-модерация",
                description:
                    "Разработка интеллектуальной системы анализа пользовательского контента, выявления нарушений и автоматизации работы модераторов.",
                technologies: "AI, API, Backend, автоматизация",
            },
        ],
        skills: [
            "TypeScript",
            "JavaScript",
            "React",
            "Next.js",
            "Node.js",
            "NestJS",
            "PHP",
            "Python",
            "PostgreSQL",
            "Redis",
            "Docker",
            "Linux",
            "Nginx",
            "Git",
            "C++",
            "C#",
            "Unity",
            "Архитектура ПО",
            "Управление проектами",
        ],
    },
    {
        id: "andrey",
        name: "Ларин Андрей",
        position: "Разработчик · Embedded Engineer",
        specialty: "Встраиваемые системы и робототехника",
        image: "/images/team/andrey.jpg",
        description:
            "Интересуюсь разработкой программно-аппаратных систем, робототехникой и автоматизацией. Работаю на стыке программирования, математики и инженерии, создавая решения для взаимодействия программного обеспечения с физическими устройствами.",
        tags: ["C / C++", "STM32", "Robotics", "Engineering"],
        education:
            "Обучаюсь на третьем курсе Кубанского государственного университета по направлению «Математика и компьютерные науки». Дополнительно изучаю многомерную оптимизацию, системное программирование и разработку на C/C++.",
        experience:
            "Основной практический опыт связан с разработкой программно-аппаратных систем, микроконтроллерным программированием и автоматизацией.\n\nЛетом 2025 года проходил стажировку в АО СКБ МО РФ, где участвовал в разработке системы управления шаговым электродвигателем с возможностью программного задания угла поворота.\n\nВ настоящее время работаю над университетским инженерным проектом по разработке системы управления и стабилизации робототехнической установки «Бабочка». Также самостоятельно разрабатываю программные и игровые приложения.",
        achievements: [
            "Практический опыт разработки систем управления электроприводами.",
            "Участие в инженерной стажировке в АО СКБ МО РФ.",
            "Разработка программной инфраструктуры робототехнической установки.",
            "Работа с STM32, CANopen и сетевым стеком lwIP.",
            "Опыт создания интерактивных приложений на Python.",
        ],
        projects: [
            {
                name: "Система управления электродвигателем",
                description:
                    "Разработка системы управления шаговым электродвигателем с программным заданием угла поворота.",
                technologies: "C/C++, микроконтроллеры",
                link: "https://github.com/Mr-LARAND/Position_system",
            },
            {
                name: "Робототехническая установка «Бабочка»",
                description:
                    "Разработка программно-аппаратной системы управления и стабилизации. Проект включает взаимодействие микроконтроллеров, управление электроприводами и дальнейшую реализацию компьютерного зрения.",
                technologies: "STM32, lwIP, CANopen, OpenCV",
                link: "https://github.com/Mr-LARAND/Real-time-control-system-Butterfly",
            },
            {
                name: "Pygame",
                description:
                    "Самостоятельная разработка небольшой игры для изучения принципов построения интерактивных приложений.",
                technologies: "Python, PyGame",
                link: "https://github.com/Mr-LARAND/Pygame",
            },
        ],
        skills: [
            "C",
            "C++",
            "Python",
            "STM32",
            "CANopen",
            "lwIP",
            "OpenCV",
            "Микроконтроллеры",
            "Робототехника",
            "Системы управления",
            "Математическое моделирование",
            "Git",
            "GitHub",
            "PyGame",
        ],
    },
    {
        id: "timofey",
        name: "Бухтияр Тимофей",
        position: "Разработчик · Game Developer",
        specialty: "Игровая разработка и программирование",
        image: "/images/team/timofey.jpg",
        description:
            "Занимаюсь разработкой программного обеспечения и интерактивных приложений. Основное направление — игровая разработка на Unity и C#. Также участвую в создании серверных компонентов и развитии современных веб-продуктов.",
        tags: ["C#", "Unity", "GameDev", "Backend"],
        education:
            "Обучаюсь на третьем курсе Кубанского государственного университета, факультет математики и компьютерных наук, направление «Математика и компьютерные науки».\n\nДополнительно прошёл образовательный курс по C# и разработке компьютерных и мобильных игр на Unity объёмом 147 академических часов.",
        experience:
            "Имею практический опыт разработки программного обеспечения, создания игровых приложений и участия в командной разработке веб-платформ.\n\nС мая 2026 года участвую в разработке De&Play. Работаю с серверной частью, базами данных и клиентскими интерфейсами, участвую в реализации новых возможностей платформы и исправлении технических проблем.\n\nТакже самостоятельно разрабатывал игровые проекты на Unity, включая обучающее приложение по дискретной математике и 2D-игру Astr.",
        achievements: [
            "Участие в разработке и развитии действующего IT-продукта De&Play.",
            "Разработка обучающей игры по дискретной математике.",
            "Создание собственной 2D-игры Astr на Unity.",
            "Реализация игровых противников с элементами искусственного интеллекта.",
            "Разработка системы генерации заданий и уровней с использованием ИИ.",
            "Неоднократные победы на всероссийских соревнованиях по лёгкой атлетике.",
        ],
        projects: [
            {
                name: "De&Play",
                description:
                    "Участие в командной разработке платформы: Backend, работа с базами данных, Frontend и реализация новых функциональных возможностей.",
                technologies: "TypeScript, JavaScript, Backend, Frontend",
                link: "https://de-play.ru/",
            },
            {
                name: "Обучающая игра по дискретной математике",
                description:
                    "Интерактивное приложение с системой заданий, уровнями, сохранением прогресса и интеллектуальными функциями генерации заданий и индивидуальной обратной связи.",
                technologies: "Unity, C#, AI",
            },
            {
                name: "Astr",
                description:
                    "Самостоятельно разработанная 2D-игра с постепенно увеличивающейся сложностью, противниками и системой сохранения результатов.",
                technologies: "Unity, C#",
            },
        ],
        skills: [
            "C#",
            "C",
            "C++",
            "Java",
            "Python",
            "JavaScript",
            "Unity",
            "Game Development",
            "Backend",
            "HTML",
            "CSS",
            "Базы данных",
            "Алгоритмизация",
            "Искусственный интеллект",
        ],
    },
];

function TeamModal({ member, onClose }: { member: TeamMember; onClose: () => void }) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`Информация об участнике: ${member.name}`}
                className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[#151515] shadow-2xl"
            >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/8 bg-[#151515]/95 px-6 py-5 backdrop-blur-xl">
                    <div>
                        <p className="text-xs tracking-[0.2em] text-[#9EFF00] uppercase">
                            Участник команды
                        </p>
                        <p className="mt-1 font-semibold">{member.position}</p>
                    </div>

                    <button
                        onClick={onClose}
                        aria-label="Закрыть"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xl text-white/60 transition hover:border-[#9EFF00]/40 hover:text-[#9EFF00]"
                    >
                        ×
                    </button>
                </div>

                <div className="p-6 sm:p-9">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                        <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                {member.name}
                            </h2>
                            <p className="mt-3 text-sm text-[#9EFF00]">{member.specialty}</p>
                        </div>
                    </div>

                    <div className="mt-9 space-y-9">
                        <section>
                            <SectionTitle>Образование</SectionTitle>
                            <p className="mt-4 whitespace-pre-line text-sm leading-8 text-white/55">
                                {member.education}
                            </p>
                        </section>

                        <section>
                            <SectionTitle>Опыт и деятельность</SectionTitle>
                            <p className="mt-4 whitespace-pre-line text-sm leading-8 text-white/55">
                                {member.experience}
                            </p>
                        </section>

                        <section>
                            <SectionTitle>Проекты</SectionTitle>
                            <div className="mt-4 grid gap-3">
                                {member.projects.map((project) => (
                                    <div
                                        key={project.name}
                                        className="rounded-2xl border border-white/[0.07] bg-white/2.5 p-5"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <h4 className="font-semibold">{project.name}</h4>
                                            {project.link && (
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs text-[#9EFF00] transition hover:opacity-70"
                                                >
                                                    Открыть проект ↗
                                                </a>
                                            )}
                                        </div>

                                        <p className="mt-3 text-sm leading-7 text-white/45">
                                            {project.description}
                                        </p>

                                        {project.technologies && (
                                            <p className="mt-4 text-xs text-white/30">
                                                {project.technologies}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <SectionTitle>Достижения</SectionTitle>
                            <div className="mt-4 space-y-3">
                                {member.achievements.map((achievement, i) => (
                                    <div
                                        key={i}
                                        className="flex gap-3 text-sm leading-7 text-white/55"
                                    >
                                        <span className="mt-1 text-[#9EFF00]">↗</span>
                                        {achievement}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <SectionTitle>Технологии и компетенции</SectionTitle>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {member.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2 text-xs text-white/60"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="flex items-center gap-3 text-lg font-semibold">
            <span className="h-5 w-1 rounded-full bg-[#9EFF00]" />
            {children}
        </h3>
    );
}

export default function About() {
    const [selected, setSelected] = useState<TeamMember | null>(null);

    return (
        <main className="relative isolate flex-1 overflow-hidden bg-[#101010] text-white">
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-60 left-1/2 h-[500] w-[700] -translate-x-1/2 rounded-full bg-[#9EFF00]/[0.07] blur-[150px]" />
                <div className="absolute top-[1100] -left-60 h-[500] w-[500] rounded-full bg-[#9EFF00]/[0.035] blur-[140px]" />
            </div>

            {/* Hero */}
            <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-28 sm:pb-32 sm:pt-36">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#9EFF00]/20 bg-[#9EFF00]/6 px-4 py-2 text-xs text-[#9EFF00]">
                        <span className="h-2 w-2 rounded-full bg-[#9EFF00] shadow-[0_0_12px_#9EFF00]" />
                        КОМАНДА · КУБГУ · IT
                    </div>

                    <h1 className="text-5xl leading-[1.08] font-bold tracking-tight sm:text-7xl lg:text-8xl">
                        Мы создаём
                        <span className="block text-[#9EFF00]">технологии.</span>
                    </h1>

                    <p className="mt-9 max-w-2xl text-base leading-8 text-white/50 sm:text-lg">
                        Мы — команда студентов Кубанского государственного университета,
                        объединённых интересом к информационным технологиям, разработке программного
                        обеспечения и искусственному интеллекту. Нас объединяет желание не просто
                        изучать технологии, а применять их для создания реальных продуктов и решения
                        практических задач.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <a
                            href="#team"
                            className="group flex items-center gap-3 rounded-xl bg-[#9EFF00] px-7 py-4 font-semibold text-black transition hover:-translate-y-1 hover:shadow-[0_10px_40px_#9EFF0025]"
                        >
                            Познакомиться с командой
                            <span className="transition group-hover:translate-y-1">↓</span>
                        </a>

                        <a
                            href="#about-project"
                            className="rounded-xl border border-white/10 px-7 py-4 text-sm text-white/70 transition hover:border-white/25 hover:text-white"
                        >
                            О нашем подходе
                        </a>
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    className="mt-24 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
                >
                    {[
                        ["03", "Участника команды"],
                        ["5+", "Лет опыта в IT"],
                        ["10+", "Технологических направлений"],
                        ["∞", "Идей для реализации"],
                    ].map(([value, label]) => (
                        <div key={label}>
                            <p className="text-4xl font-bold tracking-tight text-[#9EFF00]">
                                {value}
                            </p>
                            <p className="mt-2 text-xs text-white/35 sm:text-sm">{label}</p>
                        </div>
                    ))}
                </motion.div>
            </section>

            {/* Team */}
            <section id="team" className="border-y border-white/6 bg-white/1.5 px-6 py-28">
                <div className="mx-auto max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="mb-20 max-w-2xl"
                    >
                        <p className="text-xs font-semibold tracking-[0.25em] text-[#9EFF00] uppercase">
                            Наши люди
                        </p>

                        <h2 className="mt-5 text-4xl leading-tight font-bold sm:text-6xl">
                            Разные направления.
                            <span className="text-white/35"> Общая цель.</span>
                        </h2>

                        <p className="mt-6 leading-8 text-white/40">
                            Каждый из нас обладает собственным опытом и специализацией. Вместе мы
                            объединяем разработку программного обеспечения, инженерные решения,
                            игровые технологии и искусственный интеллект.
                        </p>
                    </motion.div>

                    <div className="space-y-12">
                        {team.map((member, index) => {
                            const reverse = index % 2 !== 0;

                            return (
                                <motion.article
                                    key={member.id}
                                    initial={{ opacity: 0, y: 35 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.65, ease: "easeOut" }}
                                    className={`group grid overflow-hidden rounded-3xl border border-white/[0.07] bg-[#161616] transition duration-500 hover:border-[#9EFF00]/25 lg:grid-cols-2 ${
                                        reverse ? "lg:[&>div:first-child]:order-2" : ""
                                    }`}
                                >
                                    {/* Image */}
                                    <div className="relative min-h-[350] overflow-hidden bg-[#202020] sm:min-h-[450]">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />

                                        <div className="absolute bottom-7 left-7">
                                            <span className="text-xs tracking-[0.2em] text-[#9EFF00]">
                                                TEAM MEMBER / 0{index + 1}
                                            </span>
                                            <p className="mt-2 text-2xl font-bold">
                                                {member.position}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
                                        <div className="mb-8 flex items-center justify-between">
                                            <span className="text-xs tracking-[0.2em] text-white/25 uppercase">
                                                0{index + 1} / 03
                                            </span>
                                            <span className="h-2 w-2 rounded-full bg-[#9EFF00] shadow-[0_0_12px_#9EFF00]" />
                                        </div>

                                        <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                            {member.name}
                                        </h3>

                                        <p className="mt-4 text-sm font-medium leading-7 text-[#9EFF00]">
                                            {member.specialty}
                                        </p>

                                        <p className="mt-7 text-sm leading-8 text-white/45">
                                            {member.description}
                                        </p>

                                        <div className="mt-8 flex flex-wrap gap-2">
                                            {member.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-xs text-white/55"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <button
                                            onClick={() => setSelected(member)}
                                            className="mt-10 flex w-fit items-center gap-3 border-b border-[#9EFF00]/40 pb-2 text-sm font-semibold text-[#9EFF00] transition hover:gap-5 hover:border-[#9EFF00]"
                                        >
                                            Подробнее об участнике
                                            <span>↗</span>
                                        </button>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* About approach */}
            <section id="about-project" className="mx-auto max-w-7xl px-6 py-28 sm:py-36">
                <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65 }}
                    >
                        <p className="text-xs font-semibold tracking-[0.25em] text-[#9EFF00] uppercase">
                            Наш подход
                        </p>

                        <h2 className="mt-5 text-4xl leading-tight font-bold sm:text-5xl">
                            Не просто изучать.
                            <span className="block text-white/35">Создавать и внедрять.</span>
                        </h2>

                        <p className="mt-7 text-sm leading-8 text-white/45">
                            Мы считаем, что настоящий профессиональный рост происходит тогда, когда
                            знания применяются на практике. Поэтому мы самостоятельно разрабатываем
                            проекты, экспериментируем с технологиями, изучаем новые инструменты и
                            ищем способы применять их для решения реальных задач.
                        </p>

                        <p className="mt-5 text-sm leading-8 text-white/45">
                            Наш опыт охватывает веб-разработку, серверную архитектуру,
                            робототехнику, игровые приложения и искусственный интеллект. Мы
                            постоянно расширяем свои компетенции и стремимся создавать решения,
                            которые имеют практическую ценность.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-3">
                        {[
                            ["01", "Разработка", "Создаём программные продукты и приложения."],
                            ["02", "Инженерия", "Работаем с алгоритмами и техническими системами."],
                            [
                                "03",
                                "Исследования",
                                "Изучаем новые технологии и возможности их применения.",
                            ],
                            [
                                "04",
                                "Командная работа",
                                "Объединяем компетенции для достижения результата.",
                            ],
                        ].map(([number, title, description], index) => (
                            <motion.div
                                key={number}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="rounded-2xl border border-white/[0.07] bg-white/2.5 p-5 transition hover:border-[#9EFF00]/25 sm:p-7"
                            >
                                <span className="text-xs text-[#9EFF00]">{number}</span>
                                <h3 className="mt-8 text-lg font-semibold">{title}</h3>
                                <p className="mt-3 text-xs leading-6 text-white/40">
                                    {description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 pb-28">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65 }}
                    className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#9EFF00]/20 bg-[#151a0e] px-8 py-20 text-center sm:px-16"
                >
                    <div className="pointer-events-none absolute -right-32 -top-40 h-[400] w-[400] rounded-full bg-[#9EFF00]/10 blur-[120px]" />
                    <div className="pointer-events-none absolute -bottom-40 -left-32 h-[350] w-[350] rounded-full bg-[#9EFF00]/6 blur-[110px]" />

                    <div className="relative">
                        <p className="text-xs font-semibold tracking-[0.25em] text-[#9EFF00] uppercase">
                            Открыты новым возможностям
                        </p>

                        <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-tight font-bold sm:text-6xl">
                            Большие идеи создаются вместе.
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/45">
                            Мы открыты к новым знакомствам, интересным проектам, технологическим
                            экспериментам и сотрудничеству.
                        </p>

                        <a
                            href="mailto:mmr-one@bk.ru"
                            className="mt-10 inline-flex items-center gap-3 rounded-xl bg-[#9EFF00] px-8 py-4 font-semibold text-black transition hover:-translate-y-1 hover:shadow-[0_10px_40px_#9EFF0030]"
                        >
                            Связаться с нами
                            <span>↗</span>
                        </a>
                    </div>
                </motion.div>
            </section>

            {/* Modal */}
            <AnimatePresence>
                {selected && <TeamModal member={selected} onClose={() => setSelected(null)} />}
            </AnimatePresence>
        </main>
    );
}
