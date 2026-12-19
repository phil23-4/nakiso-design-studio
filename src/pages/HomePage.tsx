import { HeroSection } from '@/features/story/HeroSection';
import { OurStorySection } from '@/features/story/OurStorySection';
import { NakisoPillarsSection } from '@/features/story/NakisoPillarsSection';
import { DesignProcessSection } from '@/features/story/DesignProcessSection';
import { MissionBanner } from '@/features/story/MissionBanner';
import { BeforeAfterSlider } from '@/features/studio/BeforeAfterSlider';
import { ProjectGrid } from '@/features/portfolio/ProjectGrid';


export function HomePage() {
    return (
        <>
            <HeroSection />
            <OurStorySection />
            <NakisoPillarsSection />
            <section id="process">
                <DesignProcessSection />
            </section>
            <MissionBanner />
            <BeforeAfterSlider
                title="Harare Living Room Transformation"
                subtitle="Drag the divider to compare the original shell with the completed Nakiso sanctuary."
                beforeImageUrl="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1400&q=80"
                afterImageUrl="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80"
            />
            <ProjectGrid />
        </>
    );
}