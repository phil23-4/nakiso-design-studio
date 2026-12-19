import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Heart } from 'lucide-react';
import { ProjectDetailModal } from './ProjectDetailModal';
import { useProjects } from './queries';
import { SemanticSearchBar } from './SemanticSearchBar';
import { useSemanticSearchMutation } from './semanticSearchQueries';
import { useShortlist } from './useShortlist';
import type { BrandPillarId, DesignProject, ProjectCategory } from './types';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Residential Sanctuary',
  'Architectural Renovation',
  'Bespoke Curation',
];

const PILLAR_LABELS: Record<BrandPillarId, string> = {
  nakiso: 'Nakiso · Beautification',
  mhizha: 'Mhizha · Craftsmanship',
  rugare: 'Rugare · Peace',
};

function isValidCategory(value: string | null): value is ProjectCategory {
  return (
    value === 'Residential Sanctuary' ||
    value === 'Architectural Renovation' ||
    value === 'Bespoke Curation'
  );
}

export function ProjectGrid() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeProject, setActiveProject] = useState<DesignProject | null>(null);
  const { isShortlisted, toggleShortlist } = useShortlist();

  const categoryParam = searchParams.get('category');
  const selectedCategory: 'All' | ProjectCategory = isValidCategory(categoryParam)
    ? categoryParam
    : 'All';

  const activeFilter = selectedCategory === 'All' ? undefined : selectedCategory;
  const { data: projects, isPending, isError } = useProjects(activeFilter);

  const semanticMutation = useSemanticSearchMutation();
  const semanticMatches = semanticMutation.data?.matches ?? null;

  const matchByProjectId = useMemo(() => {
    if (!semanticMatches) return null;
    return new Map(semanticMatches.map((m) => [m.projectId, m]));
  }, [semanticMatches]);

  const displayedProjects = useMemo(() => {
    if (!projects) return [];
    if (!matchByProjectId) return projects;

    return [...projects]
      .filter((p) => matchByProjectId.has(p.id))
      .sort(
        (a, b) =>
          (matchByProjectId.get(b.id)?.score ?? 0) -
          (matchByProjectId.get(a.id)?.score ?? 0)
      );
  }, [projects, matchByProjectId]);

  const handleCategoryChange = (category: 'All' | ProjectCategory) => {
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
    semanticMutation.reset();
  };

  return (
    <section id="portfolio" className="border-b border-sand bg-alabaster py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] text-terracotta uppercase">
              Selected Works
            </p>
            <h2 className="font-editorial mt-4 text-4xl font-normal tracking-tight text-obsidian md:text-5xl">
              Curated Sanctuaries
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${isActive
                    ? 'bg-obsidian text-alabaster'
                    : 'border border-sand bg-transparent text-umber hover:border-clay'
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Semantic Intent Search */}
        <div className="mt-10">
          <SemanticSearchBar
            isSearching={semanticMutation.isPending}
            activeIntent={semanticMutation.data?.query ?? null}
            source={semanticMutation.data?.source}
            errorMessage={semanticMutation.error?.message ?? null}
            onSearch={(intent) => {
              if (!projects) return;
              semanticMutation.mutate({
                request: { intent, limit: 6 },
                projects,
              });
            }}
            onClear={() => semanticMutation.reset()}
          />
        </div>

        {isPending && (
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="animate-pulse space-y-4">
                <div className="aspect-[4/5] w-full bg-linen" />
                <div className="h-4 w-1/3 bg-linen" />
                <div className="h-6 w-2/3 bg-linen" />
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div role="alert" className="mt-16 border border-sand bg-linen p-8 text-center">
            <p className="text-sm text-terracotta">
              Unable to load selected works at this moment. Please refresh to try again.
            </p>
          </div>
        )}

        {projects && displayedProjects.length === 0 && (
          <div className="mt-16 border border-sand bg-linen p-8 text-center">
            <p className="font-editorial text-2xl text-obsidian">No matching sanctuaries</p>
            <p className="mt-2 text-sm text-umber">
              Try clearing your semantic search or switching to another category.
            </p>
          </div>
        )}

        {projects && displayedProjects.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {displayedProjects.map((project) => {
              const saved = isShortlisted(project.id);
              const match = matchByProjectId?.get(project.id);

              return (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="group flex cursor-pointer flex-col"
                >
                  <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-linen p-6 text-center">
                    {project.coverImageUrl ? (
                      <img
                        src={project.coverImageUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <p className="font-editorial text-lg text-clay italic">{project.title}</p>
                    )}

                    {/* Shortlist Toggle */}
                    <button
                      type="button"
                      aria-label={
                        saved
                          ? `Remove ${project.title} from saved projects`
                          : `Save ${project.title} to shortlist`
                      }
                      aria-pressed={saved}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleShortlist(project.id);
                      }}
                      className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-alabaster/90 text-obsidian backdrop-blur-xs transition-colors hover:text-terracotta"
                    >
                      <Heart
                        className={
                          saved
                            ? 'h-4 w-4 fill-terracotta text-terracotta'
                            : 'h-4 w-4'
                        }
                      />
                    </button>

                    <span className="absolute bottom-4 left-4 bg-alabaster/90 px-3 py-1.5 text-[10px] font-medium tracking-[0.2em] text-obsidian uppercase backdrop-blur-xs">
                      {PILLAR_LABELS[project.featuredPillar]}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-between text-xs tracking-[0.15em] text-clay uppercase">
                    <span>{project.location}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl font-normal text-obsidian transition-colors group-hover:text-terracotta">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-umber">{project.summary}</p>

                  {match && (
                    <div className="mt-4 border-t border-sand pt-3">
                      <p className="text-[10px] font-medium tracking-[0.16em] text-terracotta uppercase">
                        {Math.round(match.score * 100)}% Match ·{' '}
                        {match.matchedPillars.map((p) => PILLAR_LABELS[p]).join(', ')}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-umber">{match.reason}</p>
                    </div>
                  )}

                  <span className="mt-4 inline-block text-xs font-medium tracking-[0.2em] text-obsidian uppercase underline decoration-clay underline-offset-4 transition-colors group-hover:text-terracotta group-hover:decoration-terracotta">
                    View Case Study
                  </span>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}