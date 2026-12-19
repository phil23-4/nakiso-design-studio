interface HeroSectionProps {
  onExplorePortfolio?: () => void;
  onBookConsultation?: () => void;
}

export function HeroSection({ onExplorePortfolio, onBookConsultation }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-sand bg-alabaster pt-24 pb-20 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="mb-6 text-xs font-medium tracking-[0.25em] text-terracotta uppercase">
              Nakiso Design Studio
            </p>
            <h1 className="font-editorial text-5xl leading-[1.08] font-normal tracking-tight text-obsidian sm:text-6xl lg:text-7xl">
              Refining the Art of Living
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-umber md:text-lg">
              Every home has a voice, but not every home has been heard. At Nakiso Design Studios, we
              believe that &ldquo;to beautify&rdquo;&mdash;the essence of our name&mdash;is more than
              just choosing the right colors or furniture.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onBookConsultation}
                className="bg-obsidian px-8 py-4 text-xs font-medium tracking-[0.2em] text-alabaster uppercase transition-colors duration-500 hover:bg-terracotta focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:outline-none"
              >
                Begin a Conversation
              </button>
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="border border-sand bg-transparent px-8 py-4 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition-colors duration-500 hover:border-obsidian focus-visible:ring-2 focus-visible:ring-obsidian focus-visible:outline-none"
              >
                Explore Selected Works
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-linen p-8 text-center">
              <p className="font-editorial text-xl text-clay italic">
                Editorial Hero Photography Placeholder
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
