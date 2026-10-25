export declare enum ContentStatus {
    Draft = "draft",
    Published = "published"
}
export declare enum AdminRole {
    Admin = "admin"
}
export type ProjectCategory = 'platform' | 'ai' | 'full-stack';
export interface ProjectRecord {
    id: string;
    slug: string;
    title: string;
    eyebrow: string;
    summary: string;
    problem: string;
    contribution: string[];
    technologies: string[];
    category: ProjectCategory;
    status: ContentStatus;
    order: number;
    accent: string;
    architecture?: string[];
    imageUrl?: string | null;
}
export interface ContactRequest {
    name: string;
    email: string;
    company?: string;
    message: string;
}
export interface ApiMessage {
    message: string;
}
