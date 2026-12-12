import QuickStartForm from "@/components/auth/QuickStartForm";
import Reveal from "@/components/ui/Reveal";

export default function JoinCta() {
    return (
        <section className="px-6 pb-28">
            <Reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-accent/20 bg-[#121708] px-6 py-16 text-center sm:px-16 sm:py-20">
                <div className="pointer-events-none absolute -top-40 -right-32 h-100 w-100 rounded-full bg-accent/10 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-40 -left-32 h-87.5 w-87.5 rounded-full bg-accent/6 blur-[110px]" />

                <div className="relative">
                    <p className="eyebrow">Присоединяйтесь</p>
                    <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-tight font-bold sm:text-5xl">
                        Попробуйте 180% в деле.
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/45">
                        Оставьте почту и выберите, кто вы. Дальше короткий бриф, регистрироваться отдельно не нужно.
                    </p>

                    <QuickStartForm className="mx-auto mt-10 max-w-xl" />
                </div>
            </Reveal>
        </section>
    );
}
