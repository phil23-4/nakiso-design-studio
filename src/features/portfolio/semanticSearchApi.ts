import { api } from '@/lib/api';
import type { DesignProject } from '@/features/portfolio/types';
import {
    SemanticSearchResponseSchema,
    type SemanticMatchResult,
    type SemanticSearchRequest,
    type SemanticSearchResponse,
} from '@/features/portfolio/semanticSearchSchema';

const INTENT_SYNONYMS: Record<string, string[]> = {
    calm: ['quiet', 'peace', 'rugare', 'retreat', 'minimal', 'serene', 'tranquil', 'soft'],
    warm: ['terracotta', 'clay', 'earth', 'sunlit', 'linen', 'sand', 'umber', 'cozy'],
    craft: ['artisan', 'mhizha', 'wood', 'timber', 'bespoke', 'joinery', 'stone', 'hand'],
    luxury: ['editorial', 'modern', 'sculptural', 'refined', 'nakiso', 'suite', 'villa'],
};

function scoreProjectLocally(
    project: DesignProject,
    intent: string
): SemanticMatchResult {
    const tokens = intent
        .toLowerCase()
        .split(/\s+/)
        .map((t) => t.replace(/[^a-z0-9]/g, ''))
        .filter((t) => t.length > 2);

    const haystack = [
        project.title,
        project.category,
        project.location,
        project.summary,
        project.narrative,
        project.featuredPillar,
        ...project.materialsUsed,
    ]
        .join(' ')
        .toLowerCase();

    let hits = 0;
    const matchedTerms: string[] = [];

    for (const token of tokens) {
        if (haystack.includes(token)) {
            hits += 2;
            matchedTerms.push(token);
            continue;
        }

        const synonymGroup = Object.entries(INTENT_SYNONYMS).find(
            ([key, syns]) => key === token || syns.includes(token)
        );
        if (synonymGroup) {
            const [key, syns] = synonymGroup;
            if (haystack.includes(key) || syns.some((s) => haystack.includes(s))) {
                hits += 1.5;
                matchedTerms.push(key);
            }
        }
    }

    const maxPossible = Math.max(tokens.length * 2, 1);
    const rawScore = Math.min(0.96, 0.35 + (hits / maxPossible) * 0.6);
    const uniqueTerms = Array.from(new Set(matchedTerms)).slice(0, 3);

    const reason =
        uniqueTerms.length > 0
            ? `Aligns with your focus on ${uniqueTerms.join(', ')} in a ${project.category.toLowerCase()} setting.`
            : `Complements your brief through balanced proportion and ${project.category.toLowerCase()} materiality.`;

    return {
        projectId: project.id,
        score: Number(rawScore.toFixed(2)),
        reason,
        matchedPillars: [project.featuredPillar],
    };
}

export async function searchPortfolioSemantic(
    request: SemanticSearchRequest,
    projects: DesignProject[],
    signal?: AbortSignal
): Promise<SemanticSearchResponse> {
    if (!import.meta.env.VITE_API_URL) {
        await new Promise((resolve) => setTimeout(resolve, 450));

        const ranked = projects
            .map((project) => scoreProjectLocally(project, request.intent))
            .sort((a, b) => b.score - a.score)
            .slice(0, request.limit);

        return SemanticSearchResponseSchema.parse({
            query: request.intent,
            matches: ranked,
            source: 'sample',
        });
    }

    const raw = await api.post<unknown>(
        '/api/portfolio/semantic-search',
        request,
        { signal }
    );

    const parsed = SemanticSearchResponseSchema.safeParse(raw);
    if (!parsed.success) {
        throw new Error('Received an invalid semantic search response from the server.');
    }
    return parsed.data;
}