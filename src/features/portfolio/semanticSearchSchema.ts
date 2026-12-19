import { z } from 'zod';

export const BrandPillarIdSchema = z.enum(['nakiso', 'mhizha', 'rugare']);

export const SemanticMatchResultSchema = z.object({
    projectId: z.string().min(1),
    score: z.number().min(0).max(1),
    reason: z.string().min(5),
    matchedPillars: z.array(BrandPillarIdSchema).default([]),
});

export const SemanticSearchResponseSchema = z.object({
    query: z.string().min(1),
    matches: z.array(SemanticMatchResultSchema),
    source: z.enum(['ai', 'sample']),
});

export const SemanticSearchRequestSchema = z.object({
    intent: z
        .string()
        .trim()
        .min(6, 'Describe the feeling or use-case in at least 6 characters.')
        .max(300, 'Keep your search intent under 300 characters.'),
    limit: z.number().int().min(1).max(12).default(6),
});

export type SemanticMatchResult = z.infer<typeof SemanticMatchResultSchema>;
export type SemanticSearchResponse = z.infer<typeof SemanticSearchResponseSchema>;
export type SemanticSearchRequest = z.infer<typeof SemanticSearchRequestSchema>;