import { api } from '@/lib/api';
import {
    RoomBriefResponseSchema,
    type RoomBriefRequest,
    type RoomBriefResponse,
} from '@/features/studio/roomBriefSchema';

function buildMockRoomBrief(request: RoomBriefRequest): RoomBriefResponse {
    const lower = request.prompt.toLowerCase();

    const isQuiet =
        lower.includes('calm') ||
        lower.includes('quiet') ||
        lower.includes('sleep') ||
        lower.includes('spa');
    const isCraft =
        lower.includes('wood') ||
        lower.includes('timber') ||
        lower.includes('artisan') ||
        lower.includes('craft');

    const shonaPillar = isQuiet ? 'Rugare' : isCraft ? 'Mhizha' : 'Nakiso';

    const mock: RoomBriefResponse = {
        title:
            shonaPillar === 'Rugare'
                ? `Restorative ${request.spaceType}`
                : shonaPillar === 'Mhizha'
                    ? `Artisan Timber ${request.spaceType}`
                    : `Sunlit Terracotta ${request.spaceType}`,
        shonaPillar,
        summary: `Inspired by your vision—"${request.prompt.slice(0, 110)}${request.prompt.length > 110 ? '…' : ''
            }"—this direction balances natural light, tactile honesty, and calm spatial flow.`,
        recommendedCategory:
            request.spaceType === 'Hospitality Lounge'
                ? 'Hospitality'
                : 'Residential',
        estimatedScope: 'Mhizha Redesign (8–12 weeks)',
        materials: [
            {
                name: 'Alabaster',
                hex: '#FAF8F5',
                material: 'Mineral Limewash',
                role: 'Primary walls to soften glare and expand daylight',
            },
            {
                name: 'Clay',
                hex: '#C8B6A6',
                material: 'Natural Linen / Smoked Oak',
                role: 'Drapery, upholstery, and warm architectural layering',
            },
            {
                name: 'Terracotta',
                hex: '#9E5A40',
                material: 'Kiln-Fired Clay',
                role: 'Focal vessels, accent joinery, and tactile warmth',
            },
            {
                name: 'Obsidian',
                hex: '#1C1917',
                material: 'Aged Bronze / Steel',
                role: 'Framing lines, lighting hardware, and grounding contrast',
            },
        ],
        discoveryQuestions: [
            'How does natural light move through this room across the day?',
            'Are there existing heirloom pieces or joinery you want to preserve?',
            'What level of daily wear should upholstery and stone finishes withstand?',
        ],
        source: 'sample',
    };

    return RoomBriefResponseSchema.parse(mock);
}

export async function generateRoomBrief(
    request: RoomBriefRequest,
    signal?: AbortSignal
): Promise<RoomBriefResponse> {
    if (!import.meta.env.VITE_API_URL) {
        await new Promise((resolve) => setTimeout(resolve, 650));
        return buildMockRoomBrief(request);
    }

    const raw = await api.post<unknown>('/api/studio/room-brief', request, {
        signal,
    });

    const parsed = RoomBriefResponseSchema.safeParse(raw);
    if (!parsed.success) {
        throw new Error('Received an invalid room brief format from the server.');
    }
    return parsed.data;
}