import { privateMetadata } from "@/lib/seo";

import ProfileView from "./ui/ProfileView";
import { Metadata } from "next";

export const metadata: Metadata = privateMetadata("Личный кабинет");

export default function ProfilePage() {
    return <ProfileView />;
}
