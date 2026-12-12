import { team } from "@/data/team";
import { createMetadata } from "@/lib/seo";

import AboutHero from "./ui/AboutHero";
import Approach from "./ui/Approach";
import JoinCta from "./ui/JoinCta";
import TeamSection from "./ui/TeamSection";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
    title: "О нас",
    description:
        "Команда 180%: студенты КубГУ, которые соединяют бизнес и IT-специалистов для внедрения ИИ. Познакомьтесь с людьми и подходом.",
    path: "/about",
});

export default function AboutPage() {
    return (
        <main className="relative isolate flex-1 overflow-hidden">
            <AboutHero />
            <TeamSection team={team} />
            <Approach />
            <JoinCta />
        </main>
    );
}
