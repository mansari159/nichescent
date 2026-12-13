'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/types'
import { formatPriceUSD, getVibeStyle, getFragranceTypeLabel, truncate, noteSlug } from '@/lib/utils'
import { getCountryFlag } from '@/lib/countries'
import NotePill from '@/components/NotePill'

interface Props {
  product: Product
  priority?: boolean
}

export default function ProductCard({ product, priority = false }: Props) {
  const brandName = product.brand?.name ?? ''
  const countryCode = product.brand?.country ?? null
  const countryFlag = getCountryFlag(countryCode)
  const vibeStyle = getVibeStyle(product.primary_vibe_slug)
  const notePills = [...(product.notes_top ?? []), ...(product.notes_mid ?? [])].slice(0, 3)
  const desc = product.description?.slice(0, 120) ?? ''

  return (
    <Link
      href={`/fragrance/${product.slug}`}
      className="neu-card-cream group relative p-3 flex flex-col hover:-translate-y-0.5"
      style={vibeStyle ? { borderTop: `3px solid ${vibeStyle.borderColor}` } : undefined}
    >
      {/* Image container — recessed studio stage */}
      <div className="neu-image-stage-cream aspect-square">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={`${product.name} by ${brandName}`}
            fill
            priority={priority}
            className="object-contain p-5 drop-shadow-[0_10px_18px_rgba(30,22,16,0.18)] group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="neu-btn-cream w-16 h-16 rounded-full flex items-center justify-center">
              <span className="font-serif text-2xl text-[#3a2e22]">
                {brandName.charAt(0) || '?'}
              </span>
            </div>
          </div>
        )}

        {/* Country flag badge — top left */}
        {countryFlag && (
          <span
            className="absolute top-2.5 left-2.5 text-base leading-none z-10"
            title={countryCode ?? undefined}
            aria-label={`Origin: ${countryCode}`}
          >
            {countryFlag}
          </span>
        )}

        {/* Vibe gradient badge — top right */}
        {vibeStyle && (
          <span
            className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full z-10 ring-2 ring-[#fdf7ef] shadow-sm"
            style={{ background: vibeStyle.css }}
            title={vibeStyle.name}
            aria-label={`Vibe: ${vibeStyle.name}`}
          />
        )}

        {/* Type badge */}
        <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-[#1e1610]/85 backdrop-blur-sm text-[#f5ede0] text-[10px] tracking-widest uppercase px-2.5 py-0.5 z-10">
          {getFragranceTypeLabel(product.fragrance_type)}
        </span>

        {/* Hover overlay — description only, no note pills */}
        {desc && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-[#141008]/92 backdrop-blur-sm p-4 z-20">
            <p className="text-xs text-[#e0d0b8] leading-relaxed line-clamp-4">{desc}</p>
          </div>
        )}
      </div>

      {/* Info section */}
      <div className="pt-3.5 px-1 pb-1 flex flex-col flex-1 min-h-0">
        {/* Brand name */}
        <p className="text-[11px] tracking-widest uppercase text-[#B8762A] font-sans mb-1 truncate">
          {brandName}
        </p>

        {/* Fragrance name */}
        <h3 className="font-serif text-base font-light text-[#1e1610] leading-snug mb-3 flex-1 line-clamp-2">
          {product.name}
        </h3>

        {/* Always-visible note pills */}
        {notePills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {notePills.map(note => (
              <NotePill key={note} note={note} />
            ))}
          </div>
        )}

        {/* Price + store count */}
        <div className="flex items-center justify-between pt-3 border-t border-[#e0cdb5]/70">
          <p className="text-sm font-medium text-[#1e1610]">
            {product.lowest_price ? `From ${formatPriceUSD(product.lowest_price)}` : '—'}
          </p>
          {(product.retailers_count ?? 0) > 0 && (
            <span className="text-[10px] text-[#75624e]">
              {product.retailers_count} {product.retailers_count === 1 ? 'store' : 'stores'}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
