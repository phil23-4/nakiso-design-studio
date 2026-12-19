import { OurStorySection } from '@/features/story/OurStorySection';
import { NakisoPillarsSection } from '@/features/story/NakisoPillarsSection';
import { DesignProcessSection } from '@/features/story/DesignProcessSection';
import { MissionBanner } from '@/features/story/MissionBanner';

export function StoryPage() {
    return (
        <>
            <OurStorySection />
            <NakisoPillarsSection />
            <DesignProcessSection />
            <MissionBanner />
        </>
    );
}