'use client'

import { useState } from 'react'

interface Props {
  source?: string
  placeholder?: string
  buttonText?: string
  className?: string
}

export default function EmailCapture({
  source = 'unknown',
  placeholder = 'your@email.com',
  buttonText = 'Notify Me',
  className = '',
}: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || status === 'loading') return

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRe.test(email)) {
      setErrorMsg('Please enter a valid email address.')
      setStatus('error')
      return
    }

    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), source }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
        setErrorMsg(data.error ?? 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Connection error. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-sm text-obsidian-600">
          We&apos;ll notify you when new fragrances arrive.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`w-full max-w-sm mx-auto ${className}`}>
      <div className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={e => { setEmail(e.target.value); setStatus('idle'); setErrorMsg('') }}
          placeholder={placeholder}
          disabled={status === 'loading'}
          className="neu-inset-cream flex-1 px-4 py-3 text-sm text-[#141c17] placeholder:text-[#6e756e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b5924c] disabled:opacity-60 transition-all"
          aria-label="Email address"
          required
        />
        <button
          type="submit"
          disabled={status === 'loading' || !email.trim()}
          className="neu-btn-amber px-5 py-3 font-mono text-xs tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          {status === 'loading' ? (
            <span className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 border border-[#0e0b08] border-t-transparent rounded-full animate-spin" />
              Saving…
            </span>
          ) : buttonText}
        </button>
      </div>
      {errorMsg && (
        <p className="mt-2 text-xs text-red-500">{errorMsg}</p>
      )}
    </form>
  )
}
