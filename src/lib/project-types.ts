export const categories = ["Semua", "Web Full-Stack", "Game", "AI & Algoritma"] as const;
export type Category = (typeof categories)[number];
export type Project = {
  name: string;
  repo: string;
  description: string;
  techStack: string[];
  visibility: string;
  updatedAt: string;
  show: boolean;
  pin: boolean;
  githubUrl: string;
  demoUrl: string;
  role: string;
  category?: string;
  note?: string;
  highlights?: string[];
};
