export type Skill = { id: string; slug: string; name: string };

export type SkillCategory = {
    id: string;
    slug: string;
    name: string;
    skills: Skill[];
};
