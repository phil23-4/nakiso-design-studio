import { Heart, Search, X } from 'lucide-react';

export interface PortfolioFiltersProps {
    categories: string[];
    activeCategory: string;
    searchQuery: string;
    showSavedOnly: boolean;
    savedCount: number;
    onCategoryChange: (category: string) => void;
    onSearchChange: (query: string) => void;
    onToggleSavedOnly: () => void;
    onReset: () => void;
}

export function PortfolioFilters({
    categories,
    activeCategory,
    searchQuery,
    showSavedOnly,
    savedCount,
    onCategoryChange,
    onSearchChange,
    onToggleSavedOnly,
    onReset,
}: PortfolioFiltersProps) {
    const hasActiveFilters =
        activeCategory !== 'All' || searchQuery.trim().length > 0 || showSavedOnly;

    return (
        <div className="mb-10 flex flex-col gap-5 border-b border-sand pb-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Pills */}
            <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
            >
                {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => onCategoryChange(category)}
                            className={[
                                'px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors border',
                                isActive
                                    ? 'border-obsidian bg-obsidian text-alabaster'
                                    : 'border-sand bg-linen/60 text-umber hover:border-clay hover:text-obsidian',
                            ].join(' ')}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Search + Saved Toggle */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-64 sm:flex-none">
                    <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-clay"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search projects..."
                        aria-label="Search portfolio projects"
                        className="w-full border border-sand bg-alabaster py-2 pl-9 pr-3 text-sm text-obsidian placeholder:text-clay focus:border-terracotta focus:outline-none"
                    />
                </div>

                <button
                    type="button"
                    onClick={onToggleSavedOnly}
                    aria-pressed={showSavedOnly}
                    className={[
                        'inline-flex items-center gap-2 border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors',
                        showSavedOnly
                            ? 'border-terracotta bg-terracotta text-alabaster'
                            : 'border-sand bg-alabaster text-umber hover:border-terracotta hover:text-terracotta',
                    ].join(' ')}
                >
                    <Heart className={showSavedOnly ? 'h-3.5 w-3.5 fill-current' : 'h-3.5 w-3.5'} />
                    Saved ({savedCount})
                </button>

                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] text-umber transition-colors hover:text-terracotta"
                    >
                        <X className="h-3.5 w-3.5" />
                        Reset
                    </button>
                )}
            </div>
        </div>
    );
}