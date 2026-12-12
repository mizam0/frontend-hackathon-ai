import ErrorScreen from "@/components/ui/ErrorScreen";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Страница не найдена");

export default function NotFound() {
    return (
        <ErrorScreen
            code="404"
            title="Нейросеть тоже здесь не нашла"
            text="Такой страницы нет. Либо её удалили, либо ссылка с опечаткой."
            joke="Мы спросили у ИИ, где страница. Он уверенно ответил, но выдумал."
        />
    );
}
