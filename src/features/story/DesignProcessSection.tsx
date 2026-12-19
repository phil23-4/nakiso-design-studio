interface ProcessStep {
  step: string;
  title: string;
  pillarConnection: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'I',
    title: 'Listening & Discovery',
    pillarConnection: 'Guided by Rugare',
    description:
      'Every home has a voice. We begin with an intimate walkthrough and dialogue to understand how you live, move, and seek stillness within your space.',
  },
  {
    step: 'II',
    title: 'Architectural Curation',
    pillarConnection: 'Guided by Nakiso',
    description:
      'We translate your rhythm into spatial layouts, light studies, and tactile material palettes that balance modern precision with timeless warmth.',
  },
  {
    step: 'III',
    title: 'Artisan Realization',
    pillarConnection: 'Guided by Mhizha',
    description:
      'Working alongside master joiners, stonemasons, and textile artisans, we oversee every bespoke detail until your house breathes as a true sanctuary.',
  },
];

export function DesignProcessSection() {
  return (
    <section id="process" className="border-b border-sand bg-linen py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.25em] text-terracotta uppercase">
              Our Methodology
            </p>
            <h2 className="font-editorial mt-4 text-4xl font-normal tracking-tight text-obsidian md:text-5xl">
              From Vision to Sanctuary
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-umber">
            A calm, transparent architectural process designed to honor both heritage craft and
            contemporary living.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="border border-sand bg-alabaster p-8 transition-colors duration-500 hover:border-clay md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-editorial text-2xl text-terracotta italic">{item.step}.</span>
                <span className="text-[10px] font-medium tracking-[0.2em] text-clay uppercase">
                  {item.pillarConnection}
                </span>
              </div>
              <h3 className="font-editorial mt-6 text-2xl font-normal text-obsidian md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-umber">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
