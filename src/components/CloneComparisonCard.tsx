'use client';
import Image from 'next/image';
import Link from 'next/link';
import TierPill from './TierPill';
import { getAffiliateUrl } from './FragranceCard';
import type { Fragrance } from './FragranceCard';

interface CloneComparisonCardProps {
  clone: Fragrance & { original?: Fragrance | null };
}

function BuyButton({ fragrance }: { fragrance: Fragrance }) {
  const url = getAffiliateUrl(fragrance.affiliate_links);
  if (!url) {
    return (
      <span className="font-mono text-[9px] tracking-widest uppercase" style={{ color: '#849689' }}>
        Link coming soon
      </span>
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="neu-btn-amber inline-block font-mono text-[10px] tracking-widest uppercase px-5 py-2.5"
    >
      Buy
    </a>
  );
}

function FragranceHalf({ fragrance, label }: { fragrance: Fragrance; label: string }) {
  const img = fragrance.image_url || fragrance.image_path || '/placeholder.jpg';
  return (
    <div className="flex flex-col p-3" style={{ backgroundColor: '#eae6df' }}>
      <div className="neu-image-stage-cream w-full" style={{ aspectRatio: '1/1' }}>
        <Image
          src={img}
          alt={fragrance.name}
          fill
          className="object-contain p-4 drop-shadow-[0_10px_18px_rgba(30,22,16,0.18)]"
          onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.jpg'; }}
        />
        <div
          className="absolute top-2.5 left-2.5 rounded-lg font-mono text-[8px] tracking-widest uppercase px-2.5 py-1 shadow-sm"
          style={{ backgroundColor: '#141c17', color: '#dce3dc' }}
        >
          {label}
        </div>
      </div>
      <div className="pt-4 px-2 pb-2">
        <TierPill tier={fragrance.tier} className="mb-2" />
        <Link href={`/fragrance/${fragrance.slug}`}>
          <h3 className="font-display text-xl leading-tight mb-1 hover:text-[#b5924c] transition-colors" style={{ color: '#141c17' }}>
            {fragrance.name}
          </h3>
        </Link>
        <p className="font-mono text-[9px] tracking-widest uppercase mb-4" style={{ color: '#6e756e' }}>
          {fragrance.house_name}
        </p>
        {fragrance.base_notes?.length > 0 && (
          <p className="font-mono text-[9px] mb-4" style={{ color: '#6e756e' }}>
            {fragrance.base_notes.slice(0, 3).join(' · ')}
          </p>
        )}
        <BuyButton fragrance={fragrance} />
      </div>
    </div>
  );
}

export default function CloneComparisonCard({ clone }: CloneComparisonCardProps) {
  const original = clone.original;

  return (
    <div className="neu-card-cream overflow-hidden">
      {/* VS header */}
      <div
        className="neu-inset-cream m-3 mb-0 flex items-center justify-center gap-4 py-3 px-5"
      >
        <span className="font-mono text-[9px] tracking-widest uppercase" style={{ color: '#6e756e' }}>
          {original?.house_name ?? '—'}
        </span>
        <span className="font-mono text-xs font-medium" style={{ color: '#141c17' }}>VS</span>
        <span className="font-mono text-[9px] tracking-widest uppercase" style={{ color: '#6e756e' }}>
          {clone.house_name}
        </span>
        {clone.similarity_score && (
          <span
            className="ml-auto rounded-lg font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 shadow-sm"
            style={{ backgroundColor: '#5a7a8a', color: '#fff' }}
          >
            {Math.round(clone.similarity_score * 100)}% match
          </span>
        )}
      </div>

      {/* Side-by-side */}
      <div className="grid grid-cols-2">
        {original
          ? <FragranceHalf fragrance={original} label="Original" />
          : <div className="p-8 flex items-center justify-center" style={{ color: '#6e756e' }}>
              <span className="font-mono text-xs">Original not found</span>
            </div>
        }
        <FragranceHalf fragrance={clone} label="Clone" />
      </div>
    </div>
  );
}
