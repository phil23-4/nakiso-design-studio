import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft, ArrowUpRight, Heart } from 'lucide-react';
import { useProjectBySlug } from '@/features/portfolio/queries';
import { useShortlist } from '@/features/portfolio/useShortlist';
import type { BrandPillarId, DesignProject } from '@/features/portfolio/types';

const PILLAR_LABELS: Record<BrandPillarId, string> = {
    nakiso: 'Nakiso · Beautification',
    mhizha: 'Mhizha · Craftsmanship',
    rugare: 'Rugare · Peace',
};

function aspectClass(ratio: DesignProject['galleryImages'][number]['aspectRatio']): string {
    switch (ratio) {
        case 'portrait':
            return 'aspect-[4/5]';
        case 'square':
            return 'aspect-square';
        case 'landscape':
        default:
            return 'aspect-[16/10]';
    }
}

export function ProjectDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const { isShortlisted, toggleShortlist } = useShortlist();
    const { data: project, isPending, isError } = useProjectBySlug(slug);
    const [selectedImageIdx, setSelectedImageIdx] = useState(0);

    if (isPending) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
                <div className="animate-pulse space-y-8">
                    <div className="h-4 w-32 bg-linen" />
                    <div className="h-12 w-2/3 bg-linen" />
                    <div className="aspect-[16/9] w-full bg-linen" />
                </div>
            </section>
        );
    }

    if (isError || !project) {
        return (
            <section className="mx-auto max-w-2xl px-6 py-28 text-center">
                <p className="text-xs tracking-[0.2em] text-terracotta uppercase">
                    Case Study Unavailable
                </p>
                <h1 className="font-editorial mt-3 text-4xl text-obsidian">
                    Sanctuary Not Found
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-umber">
                    This project may have been archived or the link is incomplete.
                </p>
                <Link
                    to="/portfolio"
                    className="mt-8 inline-flex items-center gap-2 bg-obsidian px-6 py-3 text-xs tracking-[0.18em] text-alabaster uppercase transition-colors hover:bg-terracotta"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Portfolio
                </Link>
            </section>
        );
    }

    const saved = isShortlisted(project.id);
    const activeGalleryItem = project.galleryImages[selectedImageIdx];
    const heroUrl = activeGalleryItem?.url ?? project.coverImageUrl;

    const handleInquire = () => {
        const params = new URLSearchParams({
            project: project.id,
            title: project.title,
            category: project.category,
        });
        navigate(`/consult?${params.toString()}`);
    };

    return (
        <article className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-16">
            {/* Breadcrumb & Shortlist */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sand pb-6">
                <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-umber uppercase transition-colors hover:text-obsidian"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Portfolio
                </Link>

                <button
                    type="button"
                    onClick={() => toggleShortlist(project.id)}
                    aria-pressed={saved}
                    className={[
                        'inline-flex items-center gap-2 border px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors',
                        saved
                            ? 'border-terracotta bg-terracotta text-alabaster'
                            : 'border-sand bg-alabaster text-umber hover:border-terracotta hover:text-terracotta',
                    ].join(' ')}
                >
                    <Heart className={saved ? 'h-3.5 w-3.5 fill-current' : 'h-3.5 w-3.5'} />
                    {saved ? 'Saved in Shortlist' : 'Save to Shortlist'}
                </button>
            </div>

            {/* Header */}
            <header className="mt-10 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.18em] text-terracotta uppercase">
                    <span>{project.category}</span>
                    <span className="text-clay">·</span>
                    <span>{PILLAR_LABELS[project.featuredPillar]}</span>
                    <span className="text-clay">·</span>
                    <span className="text-umber">
                        {project.location} · {project.year}
                    </span>
                </div>

                <h1 className="font-editorial mt-4 text-4xl font-normal text-obsidian sm:text-6xl">
                    {project.title}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-umber sm:text-lg">
                    {project.summary}
                </p>
            </header>

            {/* Primary Visual */}
            <figure className="mt-10">
                <div className="overflow-hidden border border-sand bg-linen">
                    {heroUrl ? (
                        <img
                            src={heroUrl}
                            alt={activeGalleryItem?.caption ?? project.title}
                            className="max-h-[72vh] w-full object-cover"
                        />
                    ) : (
                        <div className="flex aspect-[16/9] items-center justify-center p-8">
                            <p className="font-editorial text-2xl text-clay italic">{project.title}</p>
                        </div>
                    )}
                </div>
                {activeGalleryItem?.caption && (
                    <figcaption className="mt-3 text-xs tracking-[0.12em] text-umber">
                        {activeGalleryItem.caption}
                    </figcaption>
                )}
            </figure>

            {/* Gallery Thumbnails */}
            {project.galleryImages.length > 1 && (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {project.galleryImages.map((img, idx) => {
                        const isSelected = idx === selectedImageIdx;
                        return (
                            <button
                                key={`${img.url}-${idx}`}
                                type="button"
                                onClick={() => setSelectedImageIdx(idx)}
                                className={[
                                    'overflow-hidden border text-left transition-colors',
                                    isSelected ? 'border-terracotta' : 'border-sand hover:border-clay',
                                ].join(' ')}
                            >
                                <div className={`${aspectClass(img.aspectRatio)} bg-linen`}>
                                    <img
                                        src={img.url}
                                        alt={img.caption || `${project.title} view ${idx + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Narrative & Specs */}
            <div className="mt-14 grid gap-12 border-t border-sand pt-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <h2 className="font-editorial text-3xl text-obsidian">
                        Design Narrative
                    </h2>
                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-umber sm:text-base">
                        {project.narrative}
                    </p>
                </div>

                <aside className="space-y-8 border border-sand bg-linen/60 p-6 sm:p-8 lg:col-span-5">
                    <div>
                        <p className="text-[11px] tracking-[0.18em] text-terracotta uppercase">
                            Materials & Finishes
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {project.materialsUsed.map((material) => (
                                <li
                                    key={material}
                                    className="border border-sand bg-alabaster px-3 py-1.5 text-xs text-obsidian"
                                >
                                    {material}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="border-t border-sand pt-6">
                        <p className="font-editorial text-2xl text-obsidian">
                            Commission a Similar Sanctuary
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-umber">
                            Bring the proportions, pillar philosophy, and materiality of{' '}
                            {project.title} into your consultation brief.
                        </p>
                        <button
                            type="button"
                            onClick={handleInquire}
                            className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-obsidian px-6 py-3.5 text-xs tracking-[0.18em] text-alabaster uppercase transition-colors hover:bg-terracotta"
                        >
                            Inquire About This Space
                            <ArrowUpRight className="h-4 w-4" />
                        </button>
                    </div>
                </aside>
            </div>
        </article>
    );
}