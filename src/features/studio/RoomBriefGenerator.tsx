import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight, Loader2, Sparkles } from 'lucide-react';
import {
    RoomBriefRequestSchema,
    type RoomBriefRequest,
} from '@/features/studio/roomBriefSchema';
import { useGenerateRoomBriefMutation } from '@/features/studio/roomBriefQueries';

const SPACE_TYPES: RoomBriefRequest['spaceType'][] = [
    'Living Room',
    'Bedroom Suite',
    'Kitchen & Dining',
    'Hospitality Lounge',
    'Home Office',
];

export function RoomBriefGenerator() {
    const navigate = useNavigate();
    const [spaceType, setSpaceType] =
        useState<RoomBriefRequest['spaceType']>('Living Room');
    const [prompt, setPrompt] = useState('');
    const [validationError, setValidationError] = useState<string | null>(null);

    const {
        mutate,
        data: brief,
        isPending,
        isError,
        error,
    } = useGenerateRoomBriefMutation();

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setValidationError(null);

        const parsed = RoomBriefRequestSchema.safeParse({ prompt, spaceType });
        if (!parsed.success) {
            setValidationError(
                parsed.error.issues[0]?.message ?? 'Please refine your room description.'
            );
            return;
        }

        mutate(parsed.data);
    };

    const handleSendToConsultation = () => {
        if (!brief) return;
        const params = new URLSearchParams({
            title: `${brief.title} (AI Brief)`,
            category: brief.recommendedCategory,
        });
        navigate(`/consult?${params.toString()}`);
    };

    return (
        <section
            id="ai-room-brief"
            className="border-y border-sand bg-linen/50 py-20"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <div className="mb-10 max-w-2xl">
                    <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-terracotta">
                        <Sparkles className="h-3.5 w-3.5" />
                        AI Design Copilot
                    </p>
                    <h2 className="mt-2 font-editorial text-4xl text-obsidian sm:text-5xl">
                        Room Brief Generator
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-umber">
                        Describe the mood, light, or materials you are drawn to. We will
                        translate your words into a Nakiso design direction ready for your
                        consultation.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Prompt Form */}
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="flex flex-col justify-between border border-sand bg-alabaster p-6 sm:p-8 lg:col-span-5"
                    >
                        <div className="space-y-6">
                            <div>
                                <label
                                    htmlFor="brief-space-type"
                                    className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
                                >
                                    Space Type
                                </label>
                                <select
                                    id="brief-space-type"
                                    value={spaceType}
                                    onChange={(e) =>
                                        setSpaceType(e.target.value as RoomBriefRequest['spaceType'])
                                    }
                                    className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-terracotta focus:outline-none"
                                >
                                    {SPACE_TYPES.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="brief-prompt"
                                    className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
                                >
                                    Describe Your Vision
                                </label>
                                <textarea
                                    id="brief-prompt"
                                    rows={5}
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="e.g., A sunlit living room with warm plaster walls, quiet oak joinery, and low linen seating for evening gatherings..."
                                    className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian placeholder:text-clay focus:border-terracotta focus:outline-none"
                                />
                            </div>

                            {validationError && (
                                <p role="alert" className="text-sm text-terracotta">
                                    {validationError}
                                </p>
                            )}

                            {isError && (
                                <p role="alert" className="text-sm text-terracotta">
                                    {error.message || 'Unable to generate your brief right now.'}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isPending}
                            className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Composing Brief...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="h-4 w-4" />
                                    Generate Design Brief
                                </>
                            )}
                        </button>
                    </form>

                    {/* Output Panel */}
                    <div className="flex flex-col justify-between border border-sand bg-obsidian p-8 text-alabaster lg:col-span-7">
                        {!brief ? (
                            <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                                <Sparkles className="h-8 w-8 text-clay/60" />
                                <p className="mt-4 font-editorial text-2xl text-alabaster/90">
                                    Your tailored direction will appear here
                                </p>
                                <p className="mt-2 max-w-sm text-xs leading-relaxed text-clay">
                                    Includes a Nakiso pillar match, validated material palette,
                                    estimated scope, and discovery questions for your call.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <span className="text-[11px] uppercase tracking-[0.18em] text-clay">
                                            Pillar: {brief.shonaPillar} · {brief.recommendedCategory}
                                        </span>
                                        {brief.source === 'sample' && (
                                            <span className="border border-alabaster/25 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-clay">
                                                Sample Studio Suggestion
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="mt-2 font-editorial text-3xl text-alabaster sm:text-4xl">
                                        {brief.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-alabaster/80">
                                        {brief.summary}
                                    </p>

                                    {/* Material Swatches */}
                                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                                        {brief.materials.map((swatch) => (
                                            <div
                                                key={swatch.name}
                                                className="flex items-start gap-3 border border-alabaster/15 p-3"
                                            >
                                                <span
                                                    className="mt-0.5 h-8 w-8 shrink-0 border border-alabaster/20"
                                                    style={{ backgroundColor: swatch.hex }}
                                                    aria-hidden="true"
                                                />
                                                <div className="min-w-0">
                                                    <p className="text-xs font-medium text-alabaster">
                                                        {swatch.name}{' '}
                                                        <span className="font-normal text-clay">
                                                            ({swatch.hex})
                                                        </span>
                                                    </p>
                                                    <p className="text-[11px] text-alabaster/75">
                                                        {swatch.material}
                                                    </p>
                                                    <p className="mt-0.5 text-[11px] leading-snug text-clay">
                                                        {swatch.role}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Discovery Questions */}
                                    <div className="mt-7 border-t border-alabaster/15 pt-5">
                                        <p className="text-[10px] uppercase tracking-[0.18em] text-clay">
                                            Suggested Discovery Questions · {brief.estimatedScope}
                                        </p>
                                        <ul className="mt-2.5 space-y-1.5 text-sm text-alabaster/85">
                                            {brief.discoveryQuestions.map((question) => (
                                                <li key={question}>• {question}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleSendToConsultation}
                                    className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-terracotta px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-alabaster hover:text-obsidian"
                                >
                                    Send Brief to Consultation
                                    <ArrowUpRight className="h-4 w-4" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}