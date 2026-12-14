'use client'
import { useState } from 'react'
import type { PriceEntry } from '@/types'
import { formatPrice, formatPriceUSD, timeAgo } from '@/lib/utils'

interface Props {
  prices: PriceEntry[]
  productId: string
  productSlug: string
}

export default function PriceTable({ prices, productId, productSlug }: Props) {
  const [currency, setCurrency] = useState<'USD' | 'original'>('USD')
  const sorted = [...prices].sort((a, b) => (a.price_usd ?? 0) - (b.price_usd ?? 0))

  async function handleBuyClick(price: PriceEntry) {
    // Track the click
    await fetch('/api/track-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product_id: productId,
        retailer_id: price.retailer_id,
        source_page: 'product',
      }),
    }).catch(() => {})

    const url = price.affiliate_url || price.product_url
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  if (!prices.length) {
    return (
      <div className="neu-inset-cream p-6 text-center text-[#6e756e]">
        No prices available yet. Check back soon.
      </div>
    )
  }

  return (
    <div>
      {/* Currency toggle */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-[#141c17]">Price Comparison</h2>
        <div className="neu-inset-cream flex text-xs p-1 gap-1">
          <button
            onClick={() => setCurrency('USD')}
            className={`px-3 py-1 rounded-lg transition-all ${currency === 'USD' ? 'neu-btn-amber font-medium' : 'text-[#2d332e] hover:text-[#141c17]'}`}>
            USD
          </button>
          <button
            onClick={() => setCurrency('original')}
            className={`px-3 py-1 rounded-lg transition-all ${currency === 'original' ? 'neu-btn-amber font-medium' : 'text-[#2d332e] hover:text-[#141c17]'}`}>
            Local
          </button>
        </div>
      </div>

      {/* Price rows */}
      <div className="neu-card-cream divide-y divide-[#d4cec3]/60 overflow-hidden">
        {sorted.map((price, index) => (
          <div key={price.id}
            className={`flex items-center justify-between px-4 py-3.5 ${index === 0 ? 'bg-[#f4f1eb]' : 'hover:bg-[#f4f1eb]/60'} transition-colors`}>

            <div className="flex items-center gap-3 min-w-0">
              {/* Best deal badge */}
              {index === 0 && (
                <span className="text-xs bg-[#b5924c]/15 text-[#96773a] border border-[#b5924c]/30 font-medium px-2.5 py-0.5 rounded-full shrink-0">
                  Best deal
                </span>
              )}
              <div className="min-w-0">
                <p className="font-medium text-[#141c17] text-sm truncate">
                  {price.retailer?.name ?? 'Retailer'}
                </p>
                <p className="text-xs text-[#6e756e]">
                  Updated {timeAgo(price.last_updated)}
                  {!price.in_stock && <span className="ml-2 text-red-600">· Out of stock</span>}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="font-bold text-[#141c17]">
                  {currency === 'USD'
                    ? formatPriceUSD(price.price_usd)
                    : formatPrice(price.price, price.currency)}
                </p>
                {currency === 'USD' && price.currency !== 'USD' && (
                  <p className="text-xs text-[#6e756e]">
                    {formatPrice(price.price, price.currency)}
                  </p>
                )}
              </div>
              <button
                onClick={() => handleBuyClick(price)}
                disabled={!price.in_stock}
                className={`text-sm font-medium px-4 py-2 transition-all ${
                  price.in_stock
                    ? index === 0
                      ? 'neu-btn-amber'
                      : 'neu-btn-cream text-[#141c17]'
                    : 'rounded-xl bg-[#d4cec3]/40 text-[#6e756e] cursor-not-allowed'
                }`}>
                {price.in_stock ? 'Buy Now →' : 'Out of Stock'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#6e756e] mt-2.5">
        * We may earn a commission on purchases.{' '}
        <a href="/affiliate-disclosure" className="underline hover:text-[#141c17]">Learn more</a>
      </p>
    </div>
  )
}
