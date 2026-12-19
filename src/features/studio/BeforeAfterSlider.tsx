import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export interface BeforeAfterSliderProps {
    title: string;
    subtitle?: string;
    beforeImageUrl: string;
    afterImageUrl: string;
    beforeLabel?: string;
    afterLabel?: string;
}

export function BeforeAfterSlider({
    title,
    subtitle,
    beforeImageUrl,
    afterImageUrl,
    beforeLabel = 'Before',
    afterLabel = 'After',
}: BeforeAfterSliderProps) {
    const [position, setPosition] = useState(50);

    return (
        <section
            id="before-after"
            className="border-y border-sand bg-linen/50 py-20"
        >
            <div className="mx-auto max-w-6xl px-6 lg:px-10">
                <div className="mb-8 max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.2em] text-terracotta">
                        The Art of Refinement
                    </p>
                    <h2 className="mt-2 font-editorial text-4xl text-obsidian sm:text-5xl">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="mt-2 text-sm leading-relaxed text-umber">{subtitle}</p>
                    )}
                </div>

                <div className="relative aspect-[16/10] w-full select-none overflow-hidden border border-sand bg-obsidian">
                    {/* After Image (Full Background) */}
                    <img
                        src={afterImageUrl}
                        alt={`${title} — ${afterLabel}`}
                        className="pointer-events-none h-full w-full object-cover"
                    />

                    {/* Before Image (Clipped Overlay) */}
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                    >
                        <img
                            src={beforeImageUrl}
                            alt={`${title} — ${beforeLabel}`}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    {/* Corner Labels */}
                    <span className="pointer-events-none absolute left-4 top-4 bg-obsidian/75 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-alabaster backdrop-blur-sm">
                        {beforeLabel}
                    </span>
                    <span className="pointer-events-none absolute right-4 top-4 bg-terracotta/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-alabaster backdrop-blur-sm">
                        {afterLabel}
                    </span>

                    {/* Vertical Divider & Handle */}
                    <div
                        className="pointer-events-none absolute inset-y-0 w-0.5 bg-alabaster shadow-md"
                        style={{ left: `${position}%` }}
                    >
                        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-alabaster text-obsidian shadow-lg">
                            <MoveHorizontal className="h-4 w-4" />
                        </div>
                    </div>

                    {/* Accessible Range Input Overlay */}
                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={position}
                        onChange={(e) => setPosition(Number(e.target.value))}
                        aria-label={`Compare ${beforeLabel} and ${afterLabel} for ${title}`}
                        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                    />
                </div>
            </div>
        </section>
    );
}