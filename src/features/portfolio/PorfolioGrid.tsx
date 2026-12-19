import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Heart } from 'lucide-react';
import { useProjects } from '@/features/portfolio/queries';
import { PortfolioFilters } from '@/features/portfolio/PortfolioFilters';
import { ProjectDetailModal } from '@/features/portfolio/ProjectDetailModal';
import { useShortlist } from '@/features/portfolio/useShortList';
import type { DesignProject } from '@/features/portfolio/types';

export function ProjectGrid() {
    const { data: projects = [], isLoading, isError } = useProjects();
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedProject, setSelectedProject] = useState<DesignProject | null>(null);
    const { shortlistCount, isShortlisted, toggleShortlist } = useShortlist();

    const activeCategory = searchParams.get('category') ?? 'All';
    const searchQuery = searchParams.get('q') ?? '';
    const showSavedOnly = searchParams.get('saved') === 'true';

    const updateParams = (updates: Record<string, string | null>) => {
        const next = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, value]) => {
            if (!value || value === 'All' || value === 'false') {
                next.delete(key);
            } else {
                next.set(key, value);
            }
        });
        setSearchParams(next, { replace: true });
    };

    const categories = useMemo(() => {
        const unique = new Set(projects.map((p) => p.category));
        return ['All', ...Array.from(unique)];
    }, [projects]);

    const filteredProjects = useMemo(() => {
        const normalizedQuery = searchQuery.trim().toLowerCase();

        return projects.filter((project) => {
            if (activeCategory !== 'All' && project.category !== activeCategory) {
                return false;
            }
            if (showSavedOnly && !isShortlisted(project.id)) {
                return false;
            }
            if (normalizedQuery) {
                const haystack = [
                    project.title,
                    project.category,
                    project.location ?? '',
                    project.narrative ?? '',
                ]
                    .join(' ')
                    .toLowerCase();
                return haystack.includes(normalizedQuery);
            }
            return true;
        });
    }, [projects, activeCategory, searchQuery, showSavedOnly, isShortlisted]);

    if (isLoading) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
                <p className="text-sm text-umber">Curating portfolio spaces...</p>
            </section>
        );
    }

    if (isError) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
                <p className="text-sm text-terracotta">
                    Unable to load portfolio projects right now. Please try again shortly.
                </p>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
            <div className="mb-10 max-w-2xl">
                <p className="text-xs uppercase tracking-[0.2em] text-terracotta">
                    Selected Works
                </p>
                <h2 className="mt-2 font-editorial text-4xl text-obsidian sm:text-5xl">
                    Curated Sanctuaries
                </h2>
            </div>

            <PortfolioFilters
                categories={categories}
                activeCategory={activeCategory}
                searchQuery={searchQuery}
                showSavedOnly={showSavedOnly}
                savedCount={shortlistCount}
                onCategoryChange={(category) => updateParams({ category })}
                onSearchChange={(q) => updateParams({ q })}
                onToggleSavedOnly={() =>
                    updateParams({ saved: showSavedOnly ? null : 'true' })
                }
                onReset={() => setSearchParams({}, { replace: true })}
            />

            {filteredProjects.length === 0 ? (
                <div className="border border-sand bg-linen/50 px-6 py-16 text-center">
                    <p className="font-editorial text-2xl text-obsidian">
                        No matching spaces found
                    </p>
                    <p className="mt-2 text-sm text-umber">
                        Try adjusting your category filter or search terms.
                    </p>
                </div>
            ) : (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.map((project) => {
                        const saved = isShortlisted(project.id);
                        return (
                            <article
                                key={project.id}
                                className="group relative border border-sand bg-alabaster transition-colors hover:border-clay"
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleShortlist(project.id)}
                                    aria-label={
                                        saved
                                            ? `Remove ${project.title} from saved projects`
                                            : `Save ${project.title} to shortlist`
                                    }
                                    aria-pressed={saved}
                                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-alabaster/90 text-obsidian backdrop-blur-sm transition-colors hover:text-terracotta"
                                >
                                    <Heart
                                        className={
                                            saved
                                                ? 'h-4 w-4 fill-terracotta text-terracotta'
                                                : 'h-4 w-4'
                                        }
                                    />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(project)}
                                    className="block w-full text-left"
                                >
                                    <div className="aspect-[4/3] overflow-hidden bg-linen">
                                        <img
                                            src={project.coverImageUrl}
                                            alt={project.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <p className="text-[11px] uppercase tracking-[0.16em] text-terracotta">
                                            {project.category}
                                        </p>
                                        <h3 className="mt-1 font-editorial text-2xl text-obsidian">
                                            {project.title}
                                        </h3>
                                    </div>
                                </button>
                            </article>
                        );
                    })}
                </div>
            )}

            {selectedProject && (
                <ProjectDetailModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </section>
    );
}