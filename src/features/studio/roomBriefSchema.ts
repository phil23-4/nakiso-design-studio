import { z } from 'zod';

export const ShonaPillarSchema = z.enum(['Nakiso', 'Mhizha', 'Rugare']);

export const RoomBriefSwatchSchema = z.object({
    name: z.string().min(1),
    hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Expected 6-digit hex color'),
    material: z.string().min(1),
    role: z.string().min(1),
});

export const RoomBriefResponseSchema = z.object({
    title: z.string().min(3),
    shonaPillar: ShonaPillarSchema,
    summary: z.string().min(10),
    recommendedCategory: z.enum([
        'Residential',
        'Hospitality',
        'Commercial',
        'Bespoke Styling',
    ]),
    estimatedScope: z.string().min(3),
    materials: z.array(RoomBriefSwatchSchema).min(3).max(5),
    discoveryQuestions: z.array(z.string().min(5)).min(2).max(4),
    source: z.enum(['ai', 'sample']),
});

export const RoomBriefRequestSchema = z.object({
    prompt: z
        .string()
        .trim()
        .min(12, 'Describe your space in at least 12 characters.')
        .max(600, 'Keep your brief under 600 characters.'),
    spaceType: z.enum([
        'Living Room',
        'Bedroom Suite',
        'Kitchen & Dining',
        'Hospitality Lounge',
        'Home Office',
    ]),
});

export type ShonaPillar = z.infer<typeof ShonaPillarSchema>;
export type RoomBriefSwatch = z.infer<typeof RoomBriefSwatchSchema>;
export type RoomBriefResponse = z.infer<typeof RoomBriefResponseSchema>;
export type RoomBriefRequest = z.infer<typeof RoomBriefRequestSchema>;