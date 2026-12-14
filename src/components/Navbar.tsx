'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/discover',  label: 'Discover' },
  { href: '/houses',    label: 'Houses' },
  { href: '/origins',   label: 'Origins' },
  { href: '/clones',    label: 'Clones' },
  { href: '/search',    label: 'Search' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-neu-dark' : ''}`}
        style={{
          backgroundColor: scrolled ? 'rgba(20,16,8,0.96)' : '#111a15',
          borderBottom: `1px solid ${scrolled ? '#293b30' : 'transparent'}`,
          backdropFilter: scrolled ? 'blur(10px)' : undefined,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-lg tracking-[0.22em] uppercase transition-colors duration-200 hover:text-[#e5d09c]"
            style={{ color: '#f0f4ef' }}
          >
            RARETRACE
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-3">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href || pathname.startsWith(href + '/');
              return (
                <Link
                  key={href}
                  href={href}
                  className={`font-mono text-[10px] tracking-widest uppercase px-3.5 py-1.5 rounded-xl transition-all duration-200 ${
                    active ? 'neu-inset-dark' : 'hover:shadow-neu-dark-sm hover:bg-[#18241d]'
                  }`}
                  style={{ color: active ? '#b5924c' : '#a89380' }}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden neu-btn-dark flex flex-col gap-1.5 p-2.5"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block w-5 h-px transition-all duration-300"
                style={{
                  backgroundColor: '#dce3dc',
                  transform: menuOpen
                    ? i === 0 ? 'rotate(45deg) translate(3px, 3px)'
                      : i === 1 ? 'scaleX(0)'
                      : 'rotate(-45deg) translate(3px, -3px)'
                    : 'none',
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2"
          style={{ backgroundColor: '#111a15' }}
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-display text-3xl py-4 transition-colors duration-200"
              style={{ color: pathname === href ? '#b5924c' : '#f0f4ef' }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}