import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '@/lib/navigation';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    [
      'text-sm tracking-wide transition-colors duration-200',
      isActive
        ? 'text-terracotta font-medium'
        : 'text-umber hover:text-obsidian',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-alabaster/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          to="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-editorial text-2xl font-semibold tracking-tight text-obsidian"
        >
          Nakiso<span className="text-terracotta">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={linkClassName}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/consult"
            className="rounded-none bg-obsidian px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-terracotta"
          >
            Book Consultation
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="p-2 text-obsidian md:hidden"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-sand bg-linen px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={linkClassName}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/consult"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 inline-flex justify-center bg-obsidian px-5 py-3 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-terracotta"
            >
              Book Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}