'use client'

import { useEffect, useRef } from 'react'

function playChime(ctx: AudioContext) {
  const now = ctx.currentTime
  // Two harmonically related sine waves — soft A major fifth
  const freqs = [660, 990]
  freqs.forEach((freq, i) => {
    const osc  = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(i === 0 ? 0.035 : 0.018, now + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38)
    osc.start(now)
    osc.stop(now + 0.4)
  })
}

export default function SoundManager() {
  const ctxRef        = useRef<AudioContext | null>(null)
  const lastTargetRef = useRef<EventTarget | null>(null)
  const lastTimeRef   = useRef<number>(0)

  useEffect(() => {
    const getCtx = () => {
      if (!ctxRef.current) {
        ctxRef.current = new AudioContext()
      }
      return ctxRef.current
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const interactive = target.closest('a, button')
      if (!interactive) return
      // Debounce: only play once per element per 300ms
      if (interactive === lastTargetRef.current && Date.now() - lastTimeRef.current < 300) return
      lastTargetRef.current = interactive
      lastTimeRef.current = Date.now()
      const ctx = getCtx()
      // Resume suspended context (required by browsers after first interaction)
      if (ctx.state === 'suspended') ctx.resume().then(() => playChime(ctx))
      else playChime(ctx)
    }

    document.addEventListener('mouseover', handleOver, { passive: true })
    return () => document.removeEventListener('mouseover', handleOver)
  }, [])

  return null
}
