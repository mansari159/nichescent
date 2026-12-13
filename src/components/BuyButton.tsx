'use client'
import { track } from '@vercel/analytics'

interface Props {
  href: string
  productName: string
}

export default function BuyButton({ href, productName }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="neu-btn-amber block w-full text-center py-3.5 font-mono text-xs tracking-widest uppercase"
      onClick={() => track('buy_click', { product: productName })}
    >
      Purchase Now →
    </a>
  )
}
