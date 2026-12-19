import { PaletteExplorer } from '@/features/studio/PalleteExplorer';
import { RoomBriefGenerator } from '@/features/studio/RoomBriefGenerator';
import { BudgetEstimator } from '@/features/studio/BudgetEstimator';

const STUDIO_SECTIONS = [
    { id: 'ai-room-brief', label: 'AI Room Brief' },
    { id: 'studio-palettes', label: 'Palette Explorer' },
    { id: 'budget-estimator', label: 'Budget Estimator' },
];

export function StudioPage() {
    return (
        <div>
            {/* Page Intro & Quick-Jump Bar */}
            <section className="mx-auto max-w-7xl px-6 pb-10 pt-14 lg:px-10">
                <p className="text-xs uppercase tracking-[0.2em] text-terracotta">
                    Interactive Studio
                </p>
                <h1 className="mt-2 font-editorial text-4xl text-obsidian sm:text-5xl">
                    Shape Your Sanctuary
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-umber">
                    Explore our curated materials, draft an AI-assisted room brief, and
                    estimate your investment range—all wired to pre-fill your consultation
                    when you are ready.
                </p>

                <nav
                    aria-label="Studio tools"
                    className="mt-8 flex flex-wrap gap-2 border-b border-sand pb-6"
                >
                    {STUDIO_SECTIONS.map((section) => (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            className="border border-sand bg-linen/60 px-4 py-2 text-xs uppercase tracking-[0.14em] text-umber transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
                        >
                            {section.label}
                        </a>
                    ))}
                </nav>
            </section>

            <RoomBriefGenerator />
            <PaletteExplorer />
            <BudgetEstimator />
        </div>
    );
}