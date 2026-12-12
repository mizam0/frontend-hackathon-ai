import ErrorScreen from "@/components/ui/ErrorScreen";
import { privateMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = privateMetadata("Нет доступа");

export default function ForbiddenPage() {
    return (
        <ErrorScreen
            code="403"
            title="Сюда нельзя. Совсем."
            text="У вашего аккаунта нет прав на эту страницу. Возможно, вы зашли не под той ролью."
            joke="Охранник сказал: «Бизнесу — налево, специалистам — направо». Вы пошли прямо."
        />
    );
}
