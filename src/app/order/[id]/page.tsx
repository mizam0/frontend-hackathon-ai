import { privateMetadata } from "@/lib/seo";

import OrderView from "./ui/OrderView";
import { Metadata } from "next";

export const metadata: Metadata = privateMetadata("Заказ");

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <OrderView id={id} />;
}
