'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const items = [
  {
    symbol: '§',
    label: 'words',
    title: 'Substack',
    annotation: 'dispatches from a mind in progress',
    url: 'https://gargikadam.substack.com/',
    tag: 'essays · observations · becoming',
  },
  {
    symbol: '◈',
    label: 'cinema',
    title: 'Letterboxd',
    annotation: 'film as emotional vocabulary',
    url: 'https://boxd.it/4OAXv',
    tag: 'cinema · mood · memory',
  },
  {
    symbol: '—',
    label: 'currently reading',
    title: 'Frankenstein',
    annotation: 'Mary Shelley, 1818. On creating things. On answering for them.',
    url: null,
    tag: 'creation · responsibility · the gothic',
  },
]

export default function MyFigTree() {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const inView = useInView(textRef, { once: true, amount: 0.15 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110 will-change-transform">
        <Image src="/images/carriefinal.png" alt="" fill className="object-cover object-center" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0" style={{ background: 'rgba(72,100,52,0.68)' }} />

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 w-full min-h-screen flex flex-col justify-center items-center py-20 px-6"
      >
        <div style={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>

          {/* Top stamp */}
          <motion.span
            className="diary-stamp"
            style={{ display: 'block', marginBottom: 16 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.65 } : {}}
            transition={{ duration: 0.8 }}
          >
            posted under: identity · interests · life
          </motion.span>

          {/* Headline */}
          <motion.h2
            className="diary-title"
            style={{ fontSize: 'clamp(48px, 7vw, 100px)' }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            MY FIG TREE
          </motion.h2>

          {/* Bell Jar blockquote */}
          <motion.blockquote
            className="diary-blockquote"
            style={{
              maxWidth: 480,
              margin: '24px auto 40px',
              textAlign: 'left',
            }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.65 } : {}}
            transition={{ duration: 1.1, delay: 0.5 }}
          >
            &ldquo;I saw my life branching out before me like the green fig tree in the story...&rdquo;<br />
            <span style={{ fontSize: '0.75em', opacity: 0.75 }}>— Sylvia Plath, <em>The Bell Jar</em></span>
          </motion.blockquote>

          {/* Items */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
              maxWidth: 560,
              margin: '0 auto',
              textAlign: 'left',
            }}
          >
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.65 + i * 0.22 }}
              >
                {/* Thin rule separator between items */}
                {i > 0 && (
                  <div className="diary-rule" style={{ marginBottom: 28 }} />
                )}

                {/* Symbol + label row */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 4 }}>
                  <span
                    className="diary-deco"
                    style={{
                      fontSize: 'clamp(20px, 2.2vw, 32px)',
                      display: 'inline-block',
                      marginRight: 4,
                    }}
                  >
                    {item.symbol}
                  </span>
                  <span className="diary-stamp" style={{ display: 'inline' }}>
                    {item.label}
                  </span>
                </div>

                {/* Title — linked or plain */}
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="diary-link diary-title"
                    style={{
                      fontSize: 'clamp(22px, 3vw, 40px)',
                      display: 'block',
                      marginTop: 4,
                      cursor: 'none',
                    }}
                  >
                    {item.title}
                  </a>
                ) : (
                  <span
                    className="diary-title"
                    style={{
                      fontSize: 'clamp(22px, 3vw, 40px)',
                      display: 'block',
                      marginTop: 4,
                    }}
                  >
                    {item.title}
                  </span>
                )}

                {/* Annotation */}
                <p
                  className="diary-body"
                  style={{
                    fontStyle: 'italic',
                    opacity: 0.62,
                    marginTop: 6,
                    maxWidth: 420,
                  }}
                >
                  {item.annotation}
                </p>

                {/* Tag */}
                <span
                  className="diary-caption"
                  style={{ display: 'block', marginTop: 4, opacity: 0.28, marginBottom: i < items.length - 1 ? 28 : 0 }}
                >
                  {item.tag}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
