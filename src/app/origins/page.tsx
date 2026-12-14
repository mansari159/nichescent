import { serverClient } from '@/lib/supabase-server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Origins', description: 'Fragrance houses by country of origin.' };



export default async function OriginsPage() {
  const sb = serverClient();
  if (!sb) notFound();
  const { data: houses } = await sb
    .from('houses')
    .select('origin_country, id')
    .not('origin_country', 'is', null);

  // Count houses per country
  const countMap: Record<string, number> = {};
  for (const h of houses ?? []) {
    const c = h.origin_country as string;
    countMap[c] = (countMap[c] ?? 0) + 1;
  }

  const countries = Object.entries(countMap)
    .sort((a, b) => b[1] - a[1])
    .map(([code, count]) => ({ code, count }));

  return (
    <div style={{ backgroundColor: '#111a15', minHeight: '100vh', paddingTop: '4rem' }}>
      <div className="max-w-7xl mx-auto px-8 py-16">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: '#b5924c' }}>Explore</p>
        <h1 className="font-display text-5xl md:text-7xl font-light mb-4" style={{ color: '#f0f4ef' }}>Origins</h1>
        <p className="font-body text-lg mb-16" style={{ color: '#849689' }}>
          Fragrance traditions by country — from Grasse to Kannauj to Dubai.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {countries.map(({ code, count }) => (
            <Link
              key={code}
              href={`/origin/${code.toLowerCase()}`}
              className="neu-card-dark p-6 group hover:-translate-y-0.5"
            >
              <p className="font-display text-2xl mb-1 transition-colors group-hover:text-[#b5924c]"
                style={{ color: '#f0f4ef' }}>
                {code}
              </p>
              <p className="font-mono text-[9px] tracking-widest uppercase" style={{ color: '#849689' }}>
                {count} house{count !== 1 ? 's' : ''}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
