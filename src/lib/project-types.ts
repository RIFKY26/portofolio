export type Category = "Semua" | "Web Full-Stack" | "Game" | "AI & Algoritma";
export type Project = {
  name: string;
  repo: string;
  description: string;
  cardDescription?: string;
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
