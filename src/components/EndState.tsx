'use client'

import Link from 'next/link'
import EmailCapture from '@/components/EmailCapture'

interface Props {
  context?: string
  category?: string
  count?: number
  crossLink?: { href: string; label: string }
}

export default function EndState({ context = 'everything', category = 'fragrances', count, crossLink }: Props) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="mt-16 pt-12 pb-8">
      <div className="neu-card-cream max-w-xl mx-auto text-center p-8 sm:p-10">
        {/* Check icon */}
        <div className="neu-inset-cream w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg className="w-5 h-5 text-[#b5924c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <p className="text-[10px] tracking-widest uppercase text-[#6e756e] mb-3">
          {count ? `You've seen all ${count} ${context}` : `You've seen ${context}`}
        </p>

        <h3 className="font-serif text-3xl text-[#141c17] font-light mb-4">
          More {category} coming soon
        </h3>

        <p className="text-sm text-[#2d332e] leading-relaxed mb-8 max-w-sm mx-auto">
          We add 50+ new brands and hundreds of fragrances every week. Be first to know when new discoveries arrive.
        </p>

        <EmailCapture source="end_state" placeholder="your@email.com" buttonText="Notify Me" />

        {/* Stats */}
        <div className="neu-inset-cream flex items-center justify-center gap-8 mt-8 py-5 px-4">
          <div className="text-center">
            <p className="font-serif text-2xl text-[#141c17]">{count ?? '—'}</p>
            <p className="text-[10px] tracking-widest uppercase text-[#6e756e]">Tracking now</p>
          </div>
          <div className="w-px h-8 bg-[#d4cec3]" />
          <div className="text-center">
            <p className="font-serif text-2xl text-[#141c17]">Weekly</p>
            <p className="text-[10px] tracking-widest uppercase text-[#6e756e]">Next update</p>
          </div>
          <div className="w-px h-8 bg-[#d4cec3]" />
          <div className="text-center">
            <p className="font-serif text-2xl text-[#141c17]">50+</p>
            <p className="text-[10px] tracking-widest uppercase text-[#6e756e]">Brands added/wk</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={scrollToTop}
            className="neu-btn-cream text-xs tracking-widest uppercase text-[#2d332e] hover:text-[#141c17] px-5 py-2.5"
          >
            Back to top
          </button>
          {crossLink && (
            <Link
              href={crossLink.href}
              className="neu-btn-amber text-xs tracking-widest uppercase px-5 py-2.5"
            >
              {crossLink.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
