export function OurStorySection() {
  return (
    <section id="our-story" className="border-b border-sand bg-linen py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.25em] text-terracotta uppercase">
              Our Story
            </p>
            <h2 className="font-editorial mt-4 text-4xl leading-tight font-normal tracking-tight text-obsidian md:text-5xl">
              The Art of Refinement
            </h2>
            <div className="mt-8 h-px w-16 bg-clay" />
          </div>

          <div className="space-y-6 text-base leading-relaxed text-umber md:text-lg lg:col-span-7">
            <p>
              Our journey began with a simple Shona philosophy: that the spaces we inhabit should
              reflect the best version of ourselves. We don&apos;t just decorate rooms; we curate
              sanctuaries.
            </p>
            <p>
              By blending modern architectural precision with a deep respect for heritage and
              comfort, we transform houses into homes that breathe, inspire, and elevate.
            </p>
            <p className="font-editorial pt-2 text-2xl text-obsidian italic md:text-3xl">
              At Nakiso, we don&apos;t just design for the eye; we design for the soul.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
