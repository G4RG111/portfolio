'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    let raf: number

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }

    const tick = () => {
      rx += (mx - rx) * 0.11
      ry += (my - ry) * 0.11
      if (dotRef.current)  { dotRef.current.style.left  = `${mx}px`; dotRef.current.style.top  = `${my}px` }
      if (ringRef.current) { ringRef.current.style.left = `${rx}px`; ringRef.current.style.top = `${ry}px` }
      raf = requestAnimationFrame(tick)
    }

    const enter = () => ringRef.current?.classList.add('hovering')
    const leave = () => ringRef.current?.classList.remove('hovering')

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', (e) => {
      if ((e.target as Element).closest('a, button')) enter()
      else leave()
    })

    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}
