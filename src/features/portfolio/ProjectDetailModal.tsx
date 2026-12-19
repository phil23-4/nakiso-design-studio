import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { BrandPillarId, DesignProject } from './types';
import { useNavigate } from 'react-router';

interface ProjectDetailModalProps {
  project: DesignProject | null;
  onClose: () => void;
  onInquireAboutProject?: (projectTitle: string) => void;
}

const PILLAR_DETAILS: Record<BrandPillarId, { title: string; subtitle: string }> = {
  nakiso: { title: 'Nakiso', subtitle: 'Beautification' },
  mhizha: { title: 'Mhizha', subtitle: 'Craftsmanship' },
  rugare: { title: 'Rugare', subtitle: 'Peace' },
};

export function ProjectDetailModal({
  project,
  onClose,
  onInquireAboutProject,
}: ProjectDetailModalProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const pillar = PILLAR_DETAILS[project.featuredPillar];

  const handleInquire = (project: DesignProject) => {
    const params = new URLSearchParams({
      project: project.id,
      title: project.title,
      category: project.category,
    });

    onClose();
    onInquireAboutProject?.(project.title);
    navigate(`/consult?${params.toString()}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-xs sm:p-6 md:p-10"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-sand bg-alabaster"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-sand bg-alabaster/95 px-6 py-4 backdrop-blur-xs md:px-10">
          <span className="text-xs font-medium tracking-[0.2em] text-terracotta uppercase">
            {project.category} &middot; {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex items-center gap-2 p-1 text-xs tracking-[0.15em] text-umber uppercase transition-colors hover:text-obsidian"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-linen">
          {project.coverImageUrl ? (
            <img
              src={project.coverImageUrl}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <p className="font-editorial text-lg text-clay italic">{project.title} — Cover View</p>
          )}
        </div>

        <div className="p-6 md:p-12">
          <div className="flex flex-col justify-between gap-4 border-b border-sand pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.2em] text-clay uppercase">{project.location}</p>
              <h2
                id="project-modal-title"
                className="font-editorial mt-2 text-3xl font-normal text-obsidian md:text-5xl"
              >
                {project.title}
              </h2>
            </div>

            <div className="border-l-2 border-terracotta pl-4">
              <p className="text-[10px] tracking-[0.2em] text-umber uppercase">Guiding Pillar</p>
              <p className="font-editorial text-xl text-obsidian">
                {pillar.title}{' '}
                <span className="font-sans text-xs tracking-[0.15em] text-terracotta uppercase">
                  ({pillar.subtitle})
                </span>
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-umber md:col-span-8">
              <p className="font-medium text-obsidian">{project.summary}</p>
              <p>{project.narrative}</p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-medium tracking-[0.2em] text-obsidian uppercase">
                Material Palette
              </h3>
              <ul className="mt-4 space-y-2 border-t border-sand pt-4 text-sm text-umber">
                {project.materialsUsed.map((material) => (
                  <li key={material} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    {material}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {project.galleryImages.length > 0 && (
            <div className="mt-12 space-y-8 border-t border-sand pt-10">
              {project.galleryImages.map((img, index) => (
                <figure key={index} className="space-y-3">
                  <div className="flex min-h-64 items-center justify-center overflow-hidden bg-linen p-8">
                    {img.url ? (
                      <img
                        src={img.url}
                        alt={img.caption}
                        loading="lazy"
                        className="max-h-[32rem] w-full object-cover"
                      />
                    ) : (
                      <p className="font-editorial text-base text-clay italic">
                        Gallery Plate {index + 1}
                      </p>
                    )}
                  </div>
                  <figcaption className="text-xs leading-relaxed text-umber italic">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sand pt-8 sm:flex-row sm:items-center">
            <p className="font-editorial text-xl text-obsidian italic">
              Inspired by {project.title}?
            </p>
            <button
              type="button"
              onClick={() => handleInquire(project)}
              className="inline-flex items-center gap-2 bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-terracotta"
            >
              Inquire About This Space
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
