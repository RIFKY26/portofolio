import data from "@/data/projects.json";
import type { Project } from "./project-types";

const projects: Project[] = data;
const visible = projects.filter((project) => project.show);
export const orderedProjects = [
  ...visible.filter((project) => project.pin),
  ...visible.filter((project) => !project.pin),
];
