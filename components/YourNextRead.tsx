'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const publications = [
  {
    title: 'DCRUNet++',
    subtitle: 'Residual Module for Semantic Segmentation of Medical Imaging Data',
    venue: 'International Conference on Pattern Recognition 2024',
    url: 'https://ieeexplore.ieee.org/abstract/document/10716618',
    note: 'brain tumor · segmentation',
  },
  {
    title: 'EffUNet++',
    subtitle: 'Architecture for Brain Tumor Segmentation Using FLAIR MRI',
    venue: 'IEEE Access',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-78398-2_18',
    note: 'transfer learning · 99.87% accuracy',
  },
]

export default function YourNextRead() {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const inView = useInView(textRef, { once: true, amount: 0.2 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110 will-change-transform">
        <Image src="/images/ellefinal.png" alt="" fill className="object-cover object-center" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0" style={{ background: 'rgba(200,105,120,0.65)' }} />

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 w-full min-h-screen flex flex-col justify-center items-center py-20 px-6"
      >
        <div style={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>

          {/* Top stamp */}
          <motion.span
            className="diary-stamp"
            style={{ display: 'block', marginBottom: 8 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.65 } : {}}
            transition={{ duration: 0.8 }}
          >
            posted under: things I made
          </motion.span>

          {/* Dingbat */}
          <motion.span
            className="diary-dingbat"
            style={{ marginBottom: 20, letterSpacing: '0.6em' }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.4 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            ✦
          </motion.span>

          {/* Headline */}
          <motion.h2
            className="diary-title"
            style={{ fontSize: 'clamp(44px, 6.5vw, 96px)', marginBottom: 16 }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            YOUR NEXT READ
          </motion.h2>

          {/* Intro line */}
          <motion.p
            style={{
              fontFamily: 'var(--font-garamond), serif',
              fontStyle: 'italic',
              fontSize: 'clamp(13px, 1vw, 16px)',
              color: 'var(--parchment)',
              opacity: 0.5,
              marginTop: 12,
              marginBottom: 48,
              textAlign: 'center',
            }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.5 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
          >
            I published things. Real ones. In real journals.
          </motion.p>

          {/* Publications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {publications.map((pub, i) => (
              <motion.div
                key={pub.title}
                style={{ marginBottom: i < publications.length - 1 ? 48 : 0 }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.5 + i * 0.3 }}
              >
                {/* Publication title — linked */}
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="diary-link diary-title"
                  style={{
                    fontSize: 'clamp(28px, 4vw, 58px)',
                    display: 'inline-block',
                    cursor: 'none',
                  }}
                >
                  {pub.title}
                </a>

                {/* Subtitle */}
                <p
                  className="diary-body"
                  style={{
                    opacity: 0.65,
                    marginTop: 8,
                    textAlign: 'center',
                    maxWidth: 440,
                    margin: '8px auto 0',
                  }}
                >
                  {pub.subtitle}
                </p>

                {/* Venue — styled like company name */}
                <span
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    marginTop: 10,
                    fontFamily: 'var(--font-garamond), serif',
                    fontSize: 'clamp(14px, 1.3vw, 19px)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--parchment)',
                    opacity: 0.78,
                    fontWeight: 500,
                  }}
                >
                  {pub.venue}
                </span>

                {/* Note */}
                <p
                  style={{
                    fontFamily: 'var(--font-garamond), serif',
                    fontStyle: 'italic',
                    fontSize: '12px',
                    color: 'var(--parchment)',
                    opacity: 0.45,
                    textAlign: 'center',
                    marginTop: 6,
                  }}
                >
                  {pub.note}
                </p>

                {/* Dingbat between pubs */}
                {i < publications.length - 1 && (
                  <span
                    className="diary-dingbat"
                    style={{ display: 'block', marginTop: 40, letterSpacing: '0.8em' }}
                  >
                    · · ·
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Scholar link */}
          <motion.div
            style={{ marginTop: 48, textAlign: 'center' }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <a
              href="https://scholar.google.com/citations?user=NCP8uhkAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="diary-link"
              style={{
                fontFamily: 'var(--font-garamond), serif',
                fontSize: '0.72rem',
                letterSpacing: '0.2em',
                cursor: 'none',
              }}
            >
              read the bibliography →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
