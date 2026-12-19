import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight, Calculator, Clock } from 'lucide-react';

export type ScopeTierId = 'refresh' | 'redesign' | 'architectural';

export interface RoomOption {
    id: string;
    label: string;
    defaultSqm: number;
    baseRatePerSqm: number;
}

export interface ScopeTier {
    id: ScopeTierId;
    label: string;
    subtitle: string;
    multiplier: number;
    timelineWeeks: string;
}

const ROOM_OPTIONS: RoomOption[] = [
    { id: 'living', label: 'Living Sanctuary', defaultSqm: 40, baseRatePerSqm: 220 },
    { id: 'bedroom', label: 'Primary Suite', defaultSqm: 28, baseRatePerSqm: 200 },
    { id: 'kitchen', label: 'Kitchen & Dining', defaultSqm: 32, baseRatePerSqm: 360 },
    { id: 'hospitality', label: 'Boutique Lounge', defaultSqm: 65, baseRatePerSqm: 290 },
];

const SCOPE_TIERS: ScopeTier[] = [
    {
        id: 'refresh',
        label: 'Nakiso Refresh',
        subtitle: 'Paint, textiles, lighting & styling',
        multiplier: 1,
        timelineWeeks: '4–6 weeks',
    },
    {
        id: 'redesign',
        label: 'Mhizha Redesign',
        subtitle: 'Bespoke furniture, joinery & finishes',
        multiplier: 1.65,
        timelineWeeks: '8–12 weeks',
    },
    {
        id: 'architectural',
        label: 'Full Sanctuary',
        subtitle: 'Spatial reconfiguration & turnkey build',
        multiplier: 2.4,
        timelineWeeks: '16–24 weeks',
    },
];

function formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(value);
}

export function BudgetEstimator() {
    const navigate = useNavigate();
    const [selectedRoomId, setSelectedRoomId] = useState(ROOM_OPTIONS[0].id);
    const [selectedTierId, setSelectedTierId] = useState<ScopeTierId>('redesign');
    const [areaSqm, setAreaSqm] = useState(ROOM_OPTIONS[0].defaultSqm);

    const activeRoom =
        ROOM_OPTIONS.find((r) => r.id === selectedRoomId) ?? ROOM_OPTIONS[0];
    const activeTier =
        SCOPE_TIERS.find((t) => t.id === selectedTierId) ?? SCOPE_TIERS[1];

    const estimate = useMemo(() => {
        const mid = areaSqm * activeRoom.baseRatePerSqm * activeTier.multiplier;
        const low = Math.round((mid * 0.88) / 100) * 100;
        const high = Math.round((mid * 1.15) / 100) * 100;
        return { low, high };
    }, [areaSqm, activeRoom.baseRatePerSqm, activeTier.multiplier]);

    const handleRoomChange = (room: RoomOption) => {
        setSelectedRoomId(room.id);
        setAreaSqm(room.defaultSqm);
    };

    const handleLockEstimate = () => {
        const params = new URLSearchParams({
            title: `${activeRoom.label} — ${activeTier.label} (${areaSqm} m²)`,
            category:
                activeRoom.id === 'hospitality' ? 'Hospitality' : 'Residential',
        });
        navigate(`/consult?${params.toString()}`);
    };

    return (
        <section id="budget-estimator" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
            <div className="mb-10 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-terracotta">
                    <Calculator className="h-3.5 w-3.5" />
                    Interactive Studio Tool
                </p>
                <h2 className="mt-2 font-editorial text-4xl text-obsidian sm:text-5xl">
                    Project Investment Estimator
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-umber">
                    Estimate a realistic investment range and timeline based on your space
                    and level of transformation. Final proposals are tailored after an
                    in-studio consultation.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
                {/* Controls */}
                <div className="space-y-8 border border-sand bg-alabaster p-6 sm:p-8 lg:col-span-7">
                    {/* Room Selector */}
                    <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.16em] text-umber">
                            1. Select Space Type
                        </p>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {ROOM_OPTIONS.map((room) => {
                                const isActive = room.id === activeRoom.id;
                                return (
                                    <button
                                        key={room.id}
                                        type="button"
                                        onClick={() => handleRoomChange(room)}
                                        className={[
                                            'border px-3 py-3 text-xs font-medium transition-colors',
                                            isActive
                                                ? 'border-obsidian bg-obsidian text-alabaster'
                                                : 'border-sand bg-linen/60 text-umber hover:border-clay hover:text-obsidian',
                                        ].join(' ')}
                                    >
                                        {room.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Scope Tier Selector */}
                    <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.16em] text-umber">
                            2. Choose Transformation Scope
                        </p>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {SCOPE_TIERS.map((tier) => {
                                const isActive = tier.id === activeTier.id;
                                return (
                                    <button
                                        key={tier.id}
                                        type="button"
                                        onClick={() => setSelectedTierId(tier.id)}
                                        className={[
                                            'border p-4 text-left transition-colors',
                                            isActive
                                                ? 'border-terracotta bg-linen'
                                                : 'border-sand bg-alabaster hover:border-clay',
                                        ].join(' ')}
                                    >
                                        <span className="block font-editorial text-xl text-obsidian">
                                            {tier.label}
                                        </span>
                                        <span className="mt-1 block text-xs leading-relaxed text-umber">
                                            {tier.subtitle}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Area Slider */}
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label
                                htmlFor="area-slider"
                                className="text-xs uppercase tracking-[0.16em] text-umber"
                            >
                                3. Approximate Area
                            </label>
                            <span className="font-editorial text-2xl text-obsidian">
                                {areaSqm} m²
                            </span>
                        </div>
                        <input
                            id="area-slider"
                            type="range"
                            min={15}
                            max={150}
                            step={5}
                            value={areaSqm}
                            onChange={(e) => setAreaSqm(Number(e.target.value))}
                            className="w-full accent-terracotta"
                        />
                        <div className="mt-1 flex justify-between text-[11px] text-clay">
                            <span>15 m²</span>
                            <span>80 m²</span>
                            <span>150 m²</span>
                        </div>
                    </div>
                </div>

                {/* Result Panel */}
                <div className="flex flex-col justify-between border border-sand bg-obsidian p-8 text-alabaster lg:col-span-5">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-clay">
                            Estimated Range
                        </p>
                        <p className="mt-3 font-editorial text-4xl text-alabaster sm:text-5xl">
                            {formatCurrency(estimate.low)} – {formatCurrency(estimate.high)}
                        </p>
                        <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-clay">
                            <Clock className="h-3.5 w-3.5 text-terracotta" />
                            Typical Timeline: {activeTier.timelineWeeks}
                        </p>

                        <ul className="mt-8 space-y-2 border-t border-alabaster/15 pt-6 text-sm text-alabaster/80">
                            <li>Space: {activeRoom.label}</li>
                            <li>Scope: {activeTier.label}</li>
                            <li>Floor Area: {areaSqm} m²</li>
                        </ul>
                    </div>

                    <button
                        type="button"
                        onClick={handleLockEstimate}
                        className="mt-10 inline-flex w-full items-center justify-center gap-2 bg-terracotta px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-alabaster hover:text-obsidian"
                    >
                        Discuss This Estimate
                        <ArrowUpRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}