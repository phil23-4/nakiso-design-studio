import { useMutation } from '@tanstack/react-query';
import { generateRoomBrief } from '@/features/studio/roomBriefApi';
import type {
    RoomBriefRequest,
    RoomBriefResponse,
} from '@/features/studio/roomBriefSchema';

export function useGenerateRoomBriefMutation() {
    return useMutation<RoomBriefResponse, Error, RoomBriefRequest>({
        mutationKey: ['studio', 'room-brief'],
        mutationFn: (payload) => generateRoomBrief(payload),
    });
}