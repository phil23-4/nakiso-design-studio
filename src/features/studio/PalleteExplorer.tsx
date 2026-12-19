import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight, Check, Palette } from 'lucide-react';
import { STUDIO_PALETTES } from '@/features/studio/paletteData';

export function PaletteExplorer() {
    const navigate = useNavigate();
    const [activePaletteId, setActivePaletteId] = useState(STUDIO_PALETTES[0].id);
    const [activeSwatchId, setActiveSwatchId] = useState(
        STUDIO_PALETTES[0].swatches[2].id
    );

    const activePalette =
        STUDIO_PALETTES.find((p) => p.id === activePaletteId) ?? STUDIO_PALETTES[0];

    const activeSwatch =
        activePalette.swatches.find((s) => s.id === activeSwatchId) ??
        activePalette.swatches[0];

    const handlePaletteSelect = (paletteId: string) => {
        setActivePaletteId(paletteId);
        const next = STUDIO_PALETTES.find((p) => p.id === paletteId);
        if (next) {
            setActiveSwatchId(next.swatches[0].id);
        }
    };

    const handleUsePalette = () => {
        const params = new URLSearchParams({
            title: `${activePalette.name} Palette`,
            category: 'Bespoke Styling',
        });
        navigate(`/consult?${params.toString()}`);
    };

    return (
        <section
            id="studio-palettes"
            className="border-y border-sand bg-linen/50 py-20"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
                {/* Header */}
                <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-terracotta">
                            <Palette className="h-3.5 w-3.5" />
                            Interactive Studio Tool
                        </p>
                        <h2 className="mt-2 font-editorial text-4xl text-obsidian sm:text-5xl">
                            Material & Palette Explorer
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-umber">
                            Explore curated surface pairings inspired by the three Nakiso
                            pillars. Select a swatch to inspect its finish and architectural
                            role.
                        </p>
                    </div>

                    {/* Palette Switcher Tabs */}
                    <div
                        role="tablist"
                        aria-label="Choose a design palette"
                        className="flex flex-wrap gap-2"
                    >
                        {STUDIO_PALETTES.map((palette) => {
                            const isSelected = palette.id === activePalette.id;
                            return (
                                <button
                                    key={palette.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isSelected}
                                    onClick={() => handlePaletteSelect(palette.id)}
                                    className={[
                                        'border px-4 py-2.5 text-left transition-colors',
                                        isSelected
                                            ? 'border-obsidian bg-obsidian text-alabaster'
                                            : 'border-sand bg-alabaster text-umber hover:border-clay hover:text-obsidian',
                                    ].join(' ')}
                                >
                                    <span className="block text-[10px] uppercase tracking-[0.16em] opacity-75">
                                        {palette.shonaPillar}
                                    </span>
                                    <span className="block font-editorial text-lg leading-tight">
                                        {palette.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Main Interactive Grid */}
                <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
                    {/* Left: Layered Proportion Preview */}
                    <div className="flex flex-col justify-between border border-sand bg-alabaster p-6 lg:col-span-7">
                        <div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-terracotta">
                                {activePalette.shonaPillar} — {activePalette.name}
                            </p>
                            <h3 className="mt-1 font-editorial text-2xl text-obsidian">
                                {activePalette.subtitle}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-umber">
                                {activePalette.description}
                            </p>
                        </div>

                        {/* Proportional Color & Material Bar */}
                        <div className="mt-8 flex h-48 overflow-hidden border border-sand sm:h-56">
                            {activePalette.swatches.map((swatch, index) => {
                                const isSelected = swatch.id === activeSwatch.id;
                                const widthClass =
                                    index === 0
                                        ? 'flex-[3]'
                                        : index === 1
                                            ? 'flex-[2]'
                                            : index === 2
                                                ? 'flex-[1.5]'
                                                : 'flex-1';

                                return (
                                    <button
                                        key={swatch.id}
                                        type="button"
                                        onClick={() => setActiveSwatchId(swatch.id)}
                                        aria-label={`Inspect ${swatch.name} — ${swatch.material}`}
                                        style={{ backgroundColor: swatch.hex }}
                                        className={[
                                            widthClass,
                                            'relative transition-all duration-300 focus:outline-none',
                                            isSelected ? 'ring-2 ring-inset ring-terracotta' : 'hover:opacity-90',
                                        ].join(' ')}
                                    >
                                        {isSelected && (
                                            <span className="absolute bottom-3 left-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-alabaster/90 text-obsidian shadow-sm">
                                                <Check className="h-3.5 w-3.5" />
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Swatch Selector Pills */}
                        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {activePalette.swatches.map((swatch) => {
                                const isSelected = swatch.id === activeSwatch.id;
                                return (
                                    <button
                                        key={swatch.id}
                                        type="button"
                                        onClick={() => setActiveSwatchId(swatch.id)}
                                        className={[
                                            'flex items-center gap-2.5 border p-2.5 text-left transition-colors',
                                            isSelected
                                                ? 'border-terracotta bg-linen'
                                                : 'border-sand bg-alabaster hover:border-clay',
                                        ].join(' ')}
                                    >
                                        <span
                                            className="h-6 w-6 shrink-0 border border-sand/80"
                                            style={{ backgroundColor: swatch.hex }}
                                            aria-hidden="true"
                                        />
                                        <span className="truncate text-xs font-medium text-obsidian">
                                            {swatch.name}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Active Swatch Specification Card */}
                    <div className="flex flex-col justify-between border border-sand bg-obsidian p-8 text-alabaster lg:col-span-5">
                        <div>
                            <div className="flex items-center gap-4">
                                <div
                                    className="h-16 w-16 shrink-0 border border-alabaster/20"
                                    style={{ backgroundColor: activeSwatch.hex }}
                                />
                                <div>
                                    <p className="text-[11px] uppercase tracking-[0.18em] text-clay">
                                        {activeSwatch.hex}
                                    </p>
                                    <h4 className="font-editorial text-3xl text-alabaster">
                                        {activeSwatch.name}
                                    </h4>
                                </div>
                            </div>

                            <dl className="mt-8 space-y-5 border-t border-alabaster/15 pt-6 text-sm">
                                <div>
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-clay">
                                        Primary Material
                                    </dt>
                                    <dd className="mt-1 font-medium text-alabaster">
                                        {activeSwatch.material}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-clay">
                                        Surface Finish
                                    </dt>
                                    <dd className="mt-1 text-alabaster/90">
                                        {activeSwatch.finish}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-clay">
                                        Architectural Role
                                    </dt>
                                    <dd className="mt-1 leading-relaxed text-alabaster/80">
                                        {activeSwatch.role}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <button
                            type="button"
                            onClick={handleUsePalette}
                            className="mt-10 inline-flex w-full items-center justify-center gap-2 bg-terracotta px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-alabaster hover:text-obsidian"
                        >
                            Bring This Palette to a Consultation
                            <ArrowUpRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}