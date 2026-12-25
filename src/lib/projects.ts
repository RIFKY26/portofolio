import data from "@/data/projects.json";
import type { Project } from "./project-types";

const projects: Project[] = data;
const visible = projects.filter((project) => project.show);
export const orderedProjects = [...visible].sort(
  (a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER),
);
