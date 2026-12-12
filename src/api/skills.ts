import { get } from "@/lib/api";
import type { SkillCategory } from "@/types/skill";

export const skillsApi = {
    list: () => get<SkillCategory[]>("/skills"),
};
