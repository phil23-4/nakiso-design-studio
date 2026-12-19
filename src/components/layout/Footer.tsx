export function Footer() {
  return (
    <footer className="border-t border-sand bg-linen py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-editorial text-3xl text-obsidian">Nakiso Design Studio</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-umber">
              Refining the art of living by transforming everyday spaces into beautiful, functional
              sanctuaries that celebrate individuality and craftsmanship.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.2em] text-terracotta uppercase">
              Philosophy
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-umber">
              <li>Nakiso &mdash; Beautification</li>
              <li>Mhizha &mdash; Craftsmanship</li>
              <li>Rugare &mdash; Peace</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.2em] text-terracotta uppercase">Studio</p>
            <ul className="mt-4 space-y-2.5 text-sm text-umber">
              <li>
                <a href="#our-story" className="transition-colors hover:text-obsidian">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition-colors hover:text-obsidian">
                  Selected Works
                </a>
              </li>
              <li>
                <a href="#inquire" className="transition-colors hover:text-obsidian">
                  Book a Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-sand pt-8 text-xs text-clay sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Nakiso Design Studio. All rights reserved.</p>
          <p className="tracking-[0.15em] uppercase">Designed for the Soul</p>
        </div>
      </div>
    </footer>
  );
}
