import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center"
      style={{ backgroundColor: 'var(--dark-bg)' }}
    >
      <div className="neu-card-dark p-10 sm:p-14 max-w-lg w-full">
        <p
          className="font-display font-light leading-none mb-4"
          style={{ fontSize: '96px', color: 'var(--dark-border)' }}
        >
          404
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-light mb-3" style={{ color: 'var(--dark-heading)' }}>
          Fragrance not found.
        </h1>
        <p className="font-body text-base mb-8 max-w-sm mx-auto" style={{ color: '#849689' }}>
          This page doesn&apos;t exist — but the fragrance you&apos;re looking for might.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            { href: '/',         label: 'Homepage' },
            { href: '/discover', label: 'Discover' },
            { href: '/houses',   label: 'Houses' },
            { href: '/search',   label: 'Search' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="neu-btn-dark font-mono text-[10px] tracking-widest uppercase px-5 py-2.5 hover:text-[#b5924c]"
              style={{ color: '#849689' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
