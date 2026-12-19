import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchProjectBySlug, fetchProjects } from './api';
import type { ProjectCategory, DesignProject } from './types';

export const portfolioKeys = {
  all: ['projects'] as const,
  lists: () => [...portfolioKeys.all, 'list'] as const,
  list: (category?: ProjectCategory) => [...portfolioKeys.lists(), { category }] as const,
  details: () => [...portfolioKeys.all, 'detail'] as const,
  detail: (slug: string) => [...portfolioKeys.details(), slug] as const,
};

export function useProjects(category?: ProjectCategory) {
  return useQuery({
    queryKey: portfolioKeys.list(category),
    queryFn: () => fetchProjects(category),
  });
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: portfolioKeys.detail(slug),
    queryFn: () => fetchProjectBySlug(slug),
    enabled: Boolean(slug),
  });
}

export function useProjectBySlug(slug: string | undefined) {
  const queryClient = useQueryClient();
  const { data: allProjects } = useProjects();

  return useQuery<DesignProject | undefined>({
    queryKey: ['portfolio', 'project', slug],
    enabled: Boolean(slug),
    initialData: () => {
      if (!slug) return undefined;
      const cached = queryClient.getQueriesData<DesignProject[]>({
        queryKey: ['portfolio', 'projects'],
      });
      for (const [, list] of cached) {
        const hit = list?.find((item) => item.slug === slug);
        if (hit) return hit;
      }
      return allProjects?.find((item) => item.slug === slug);
    },
    queryFn: async () => {
      if (!slug) return undefined;
      // Replace with api.get<DesignProject>(`/api/portfolio/${slug}`) once your backend exposes it.
      const list = allProjects ?? (await queryClient.ensureQueryData({
        queryKey: ['portfolio', 'projects', undefined],
        queryFn: () => {
          throw new Error('Portfolio list not cached');
        },
      }));
      return list?.find((item) => item.slug === slug);
    },
  });
}