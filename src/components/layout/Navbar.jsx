import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import { siteData } from '../../data/siteData';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Flagships', href: '#flagships' },
  { label: 'Events', href: '#events' },
  { label: 'Partners', href: '#partners' },
  { label: 'Recognition', href: '#recognition' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass = 'text-sm font-medium text-ieeeBlue hover:underline';

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card/80 backdrop-blur">
      <div className="mx-auto flex max-w-[62rem] items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="font-bold text-ink">
          {siteData.brand}
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-card text-ink"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile sections"
          className="border-t border-line bg-card md:hidden"
        >
          <ul className="mx-auto flex max-w-[62rem] flex-col px-5 py-2">
            {links.map((l) => (
              <li key={l.href} className="border-b border-line last:border-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-medium text-ieeeBlue"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
