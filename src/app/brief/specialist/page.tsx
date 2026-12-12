import { privateMetadata } from "@/lib/seo";

import SpecialistBrief from "./ui/SpecialistBrief";
import { Metadata } from "next";

export const metadata: Metadata = privateMetadata(
    "Бриф специалиста",
    "Расскажите об опыте и навыках, чтобы получать подходящие заказы на внедрение ИИ.",
);

export default function SpecialistBriefPage() {
    return <SpecialistBrief />;
}
