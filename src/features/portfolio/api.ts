import { api } from '@/lib/api';
import { MOCK_PROJECTS } from './mockData';
import type { DesignProject, ProjectCategory } from './types';

const USE_MOCK = !import.meta.env.VITE_API_URL;

export async function fetchProjects(category?: ProjectCategory): Promise<DesignProject[]> {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    if (!category) return MOCK_PROJECTS;
    return MOCK_PROJECTS.filter((project) => project.category === category);
  }

  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  return api.get<DesignProject[]>(`/projects${query}`);
}

export async function fetchProjectBySlug(slug: string): Promise<DesignProject> {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const found = MOCK_PROJECTS.find((project) => project.slug === slug);
    if (!found) {
      throw new Error(`Project "${slug}" not found`);
    }
    return found;
  }

  return api.get<DesignProject>(`/projects/${encodeURIComponent(slug)}`);
}
