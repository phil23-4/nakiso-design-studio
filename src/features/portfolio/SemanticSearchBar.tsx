import { useState, type SubmitEvent } from 'react';
import { Loader2, Sparkles, X } from 'lucide-react';
import { SemanticSearchRequestSchema } from '@/features/portfolio/semanticSearchSchema';

export interface SemanticSearchBarProps {
    isSearching: boolean;
    activeIntent: string | null;
    source?: 'ai' | 'sample';
    errorMessage?: string | null;
    onSearch: (intent: string) => void;
    onClear: () => void;
}

const EXAMPLE_INTENTS = [
    'Calm bedroom with soft natural light',
    'Warm terracotta dining room for hosting',
    'Artisan timber and quiet joinery',
];

export function SemanticSearchBar({
    isSearching,
    activeIntent,
    source,
    errorMessage,
    onSearch,
    onClear,
}: SemanticSearchBarProps) {
    const [input, setInput] = useState(activeIntent ?? '');
    const [validationError, setValidationError] = useState<string | null>(null);

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setValidationError(null);

        const parsed = SemanticSearchRequestSchema.safeParse({
            intent: input,
            limit: 6,
        });

        if (!parsed.success) {
            setValidationError(
                parsed.error.issues[0]?.message ?? 'Please enter a short description.'
            );
            return;
        }

        onSearch(parsed.data.intent);
    };

    const handleExampleClick = (example: string) => {
        setInput(example);
        setValidationError(null);
        onSearch(example);
    };

    const handleClear = () => {
        setInput('');
        setValidationError(null);
        onClear();
    };

    return (
        <div className="mb-8 border border-sand bg-linen/60 p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-terracotta">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI Semantic Match
                </p>
                {activeIntent && source === 'sample' && (
                    <span className="border border-clay/60 bg-alabaster px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-umber">
                        Sample Local Matching
                    </span>
                )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='Describe the space you want (e.g., "quiet sunlit lounge with warm plaster")'
                    aria-label="Semantic portfolio search"
                    className="flex-1 border border-sand bg-alabaster px-4 py-2.5 text-sm text-obsidian placeholder:text-clay focus:border-terracotta focus:outline-none"
                />
                <div className="flex gap-2">
                    <button
                        type="submit"
                        disabled={isSearching}
                        className="inline-flex items-center justify-center gap-2 bg-obsidian px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-alabaster transition-colors hover:bg-terracotta disabled:opacity-60"
                    >
                        {isSearching ? (
                            <>
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                Matching
                            </>
                        ) : (
                            'Match'
                        )}
                    </button>
                    {activeIntent && (
                        <button
                            type="button"
                            onClick={handleClear}
                            aria-label="Clear semantic match"
                            className="inline-flex items-center justify-center border border-sand bg-alabaster px-3 py-2.5 text-umber transition-colors hover:border-terracotta hover:text-terracotta"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </form>

            <div className="mt-3 flex flex-wrap gap-2">
                {EXAMPLE_INTENTS.map((example) => (
                    <button
                        key={example}
                        type="button"
                        onClick={() => handleExampleClick(example)}
                        className="text-[11px] text-umber underline-offset-4 transition-colors hover:text-terracotta hover:underline"
                    >
                        "{example}"
                    </button>
                ))}
            </div>

            {(validationError || errorMessage) && (
                <p role="alert" className="mt-2.5 text-xs text-terracotta">
                    {validationError ?? errorMessage}
                </p>
            )}
        </div>
    );
}