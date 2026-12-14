'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center"
      style={{ backgroundColor: '#111a15' }}
    >
      <div className="neu-card-dark p-10 sm:p-14 max-w-md w-full">
        <p
          className="font-display font-light leading-none mb-4"
          style={{ fontSize: '96px', color: '#293b30' }}
        >
          500
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-light mb-3" style={{ color: '#f0f4ef' }}>
          Something went wrong.
        </h1>
        <p className="font-body text-base mb-8 max-w-sm mx-auto" style={{ color: '#849689' }}>
          An unexpected error occurred. Please try again or get in touch if the problem persists.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={reset}
            className="neu-btn-amber font-mono text-[10px] tracking-widest uppercase px-6 py-2.5"
          >
            Try again
          </button>
          <Link
            href="/"
            className="neu-btn-dark font-mono text-[10px] tracking-widest uppercase px-6 py-2.5"
            style={{ color: '#849689' }}
          >
            Go home
          </Link>
        </div>
        {error.digest && (
          <p className="font-mono text-[9px] mt-8" style={{ color: '#6a5a48' }}>
            Error reference: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
