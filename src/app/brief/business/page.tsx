import { privateMetadata } from "@/lib/seo";

import BusinessBrief from "./ui/BusinessBrief";
import { Metadata } from "next";

export const metadata: Metadata = privateMetadata(
    "Бриф для бизнеса",
    "Расскажите о задаче, и мы подберём варианты внедрения ИИ с ценой и сроками.",
);

export default function BusinessBriefPage() {
    return <BusinessBrief />;
}
