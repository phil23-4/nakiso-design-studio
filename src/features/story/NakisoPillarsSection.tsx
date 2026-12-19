interface PillarItem {
  number: string;
  shonaTitle: string;
  englishSubtitle: string;
  description: string;
}

const PILLARS: PillarItem[] = [
  {
    number: '01',
    shonaTitle: 'Nakiso',
    englishSubtitle: 'Beautification',
    description:
      'We strive for aesthetic excellence in every detail. From the grand vision to the smallest accent, beauty guides every decision we make.',
  },
  {
    number: '02',
    shonaTitle: 'Mhizha',
    englishSubtitle: 'Craftsmanship',
    description:
      'We value the skill of the artisan and the quality of the build. Every piece we select tells a story of dedication and mastery.',
  },
  {
    number: '03',
    shonaTitle: 'Rugare',
    englishSubtitle: 'Peace',
    description:
      'We design for tranquility, ensuring every space feels like a retreat. Your home should be a sanctuary from the outside world.',
  },
];

export function NakisoPillarsSection() {
  return (
    <section id="pillars" className="border-b border-sand bg-alabaster py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-16 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] text-terracotta uppercase">
            Our Core Values
          </p>
          <h2 className="font-editorial mt-4 text-4xl font-normal tracking-tight text-obsidian md:text-5xl">
            The Nakiso Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-sand border-y border-sand md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.shonaTitle}
              className="flex flex-col justify-between py-10 md:px-8 md:py-12 first:md:pl-0 last:md:pr-0"
            >
              <div>
                <span className="text-xs tracking-[0.2em] text-clay">{pillar.number}</span>
                <h3 className="font-editorial mt-6 text-3xl font-normal text-obsidian md:text-4xl">
                  {pillar.shonaTitle}
                </h3>
                <p className="mt-2 text-xs font-medium tracking-[0.25em] text-terracotta uppercase">
                  {pillar.englishSubtitle}
                </p>
              </div>
              <p className="mt-8 text-base leading-relaxed text-umber">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
