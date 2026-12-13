'use client';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TierPill from './TierPill';
import NotesPyramid from './NotesPyramid';
import { getAffiliateUrl } from './FragranceCard';
import type { Fragrance } from './FragranceCard';

interface ExpandedFragranceCardProps {
  fragrance: Fragrance;
  onClose: () => void;
}

export default function ExpandedFragranceCard({ fragrance, onClose }: ExpandedFragranceCardProps) {
  // SSR guard — never call createPortal during server render
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const affiliateUrl = getAffiliateUrl(fragrance.affiliate_links);

  useEffect(() => {
    setMounted(true);
    router.replace(`/fragrance/${fragrance.slug}`);
    // Escape key listener
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleClose() {
    router.replace('/discover');
    // Delay actual unmount so FLIP animation can play
    setTimeout(onClose, 400);
  }

  const img = fragrance.image_url || fragrance.image_path || '/placeholder.jpg';

  const modal = (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100]"
        style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
        onClick={handleClose}
      />
      <motion.div
        key="card"
        layoutId={`card-${fragrance.id}`}
        className="neu-card-cream fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 z-[101] w-full md:w-[680px] md:-translate-x-1/2 md:-translate-y-1/2 overflow-y-auto rounded-t-3xl md:rounded-3xl"
        style={{ maxHeight: '90vh' }}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="neu-btn-cream absolute top-4 right-4 z-10 font-mono text-[10px] tracking-widest uppercase px-3 py-2"
          style={{ color: 'var(--cream-text)' }}
        >
          ✕ Close
        </button>

        {/* Top 40%: studio-lit image */}
        <div className="p-4 sm:p-6 pb-0">
          <motion.div layoutId={`card-image-${fragrance.id}`} className="neu-image-stage-cream relative w-full" style={{ height: '240px' }}>
            <Image
              src={img}
              alt={fragrance.name}
              fill
              className="object-contain p-4 drop-shadow-[0_12px_20px_rgba(30,22,16,0.2)]"
              onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.jpg'; }}
            />
          </motion.div>
        </div>

        {/* Bottom 60%: content */}
        <div className="p-5 sm:p-8">
          <TierPill tier={fragrance.tier} className="mb-3" />
          <h2 className="font-display text-2xl sm:text-3xl leading-tight mb-1" style={{ color: 'var(--cream-heading)' }}>
            {fragrance.name}
          </h2>
          {fragrance.house_name && (
            <Link href={`/house/${fragrance.slug}`}>
              <p className="font-mono text-[10px] tracking-widest uppercase mb-6 transition-colors" style={{ color: 'var(--cream-text)', opacity: 0.7 }}>
                {fragrance.house_name}
              </p>
            </Link>
          )}

          {fragrance.plain_description && (
            <p className="font-body text-sm sm:text-base leading-relaxed mb-6" style={{ color: 'var(--cream-text)' }}>
              {fragrance.plain_description}
            </p>
          )}

          {/* Tags */}
          {fragrance.mood_tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {fragrance.mood_tags.map(t => (
                <span key={t} className="neu-inset-cream font-mono text-[9px] tracking-widest uppercase px-3 py-1.5"
                  style={{ color: 'var(--cream-text)' }}>
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* Notes pyramid */}
          {(fragrance.top_notes?.length > 0 || fragrance.heart_notes?.length > 0 || fragrance.base_notes?.length > 0) && (
            <div className="mb-8">
              <NotesPyramid top={fragrance.top_notes ?? []} heart={fragrance.heart_notes ?? []} base={fragrance.base_notes ?? []} />
            </div>
          )}

          {/* Affiliate CTA — conditional */}
          {affiliateUrl ? (
            <a
              href={affiliateUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="neu-btn-amber block w-full text-center font-mono text-[11px] tracking-widest uppercase py-4"
            >
              Buy Now
            </a>
          ) : (
            <p className="font-mono text-[10px] tracking-widest uppercase text-center py-4" style={{ color: 'var(--cream-text)', opacity: 0.6 }}>
              Link coming soon
            </p>
          )}

          {/* Full page link */}
          <div className="text-center mt-4">
            <Link
              href={`/fragrance/${fragrance.slug}`}
              className="font-mono text-[10px] tracking-widest uppercase transition-colors"
              style={{ color: 'var(--amber)' }}
            >
              Full page →
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(modal, document.body);
}
