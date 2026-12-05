import type { Project } from '../types';

export function getHomepageProjects(projects: Project[]): Project[] {
  const featured = projects.filter((project) => project.featured);
  const remaining = projects.filter((project) => !project.featured);
  return [...featured, ...remaining].slice(0, 5);
}
