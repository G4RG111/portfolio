'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

export default function LetsTalk() {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const inView = useInView(textRef, { once: true, amount: 0.2 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110 will-change-transform">
        <Image src="/images/barbiefinal.png" alt="" fill className="object-cover object-center" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0" style={{ background: 'rgba(210,30,100,0.64)' }} />

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 w-full min-h-screen flex flex-col justify-center items-center py-20 px-6"
      >
        <div style={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>

          {/* Final entry stamp */}
          <motion.span
            className="diary-stamp"
            style={{ display: 'block', marginBottom: 16 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.65 } : {}}
            transition={{ duration: 0.8 }}
          >
            final entry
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
            style={{ fontSize: 'clamp(56px, 9vw, 130px)' }}
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            LET&apos;S TALK
          </motion.h2>

          {/* Tagline */}
          <motion.p
            style={{
              fontFamily: 'var(--font-garamond), serif',
              fontStyle: 'italic',
              fontSize: 'clamp(14px, 1.2vw, 19px)',
              color: 'var(--parchment)',
              opacity: 0.68,
              maxWidth: 420,
              margin: '24px auto 0',
              lineHeight: 1.7,
              textAlign: 'center',
            }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.68 } : {}}
            transition={{ duration: 1.1, delay: 0.7 }}
          >
            I am open to research collaborations, product roles, creative projects, and conversations worth having.
          </motion.p>

          {/* Thin rule */}
          <motion.div
            style={{
              width: 96,
              height: 1,
              background: 'rgba(205,175,220,0.2)',
              margin: '32px auto',
            }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.9 }}
          />

          {/* Contact items */}
          <motion.div
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.0 }}
          >
            {/* LinkedIn */}
            <div style={{ textAlign: 'center' }}>
              <span className="diary-caption" style={{ display: 'block', marginBottom: 4 }}>
                LinkedIn
              </span>
              <a
                href="https://www.linkedin.com/in/gargi-kadam-58363a267/"
                target="_blank"
                rel="noopener noreferrer"
                className="diary-link diary-body"
                style={{ cursor: 'none' }}
              >
                gargi-kadam
              </a>
            </div>

            {/* Separator */}
            <span className="diary-dingbat" style={{ letterSpacing: '0.6em', fontSize: '0.65rem' }}>
              · · ·
            </span>

            {/* GitHub */}
            <div style={{ textAlign: 'center' }}>
              <span className="diary-caption" style={{ display: 'block', marginBottom: 4 }}>
                GitHub
              </span>
              <a
                href="https://github.com/G4RG111"
                target="_blank"
                rel="noopener noreferrer"
                className="diary-link diary-body"
                style={{ cursor: 'none' }}
              >
                G4RG111
              </a>
            </div>

            {/* Separator */}
            <span className="diary-dingbat" style={{ letterSpacing: '0.6em', fontSize: '0.65rem' }}>
              · · ·
            </span>

            {/* Email */}
            <div style={{ textAlign: 'center' }}>
              <span className="diary-caption" style={{ display: 'block', marginBottom: 4 }}>
                Email
              </span>
              <a
                href="mailto:gargikadam141@gmail.com"
                className="diary-link diary-body"
                style={{ cursor: 'none' }}
              >
                gargikadam141@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Closing */}
          <motion.div
            style={{ marginTop: 56, textAlign: 'center' }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 1.3 }}
          >
            <span className="diary-dingbat" style={{ letterSpacing: '0.8em', marginBottom: 16, display: 'block' }}>
              ✦ · ✦
            </span>
            <span className="diary-stamp" style={{ display: 'block', marginTop: 16 }}>
              Gargi Kadam · Boston, MA · 2025–2027
            </span>
            <p
              style={{
                fontFamily: 'var(--font-garamond), serif',
                fontStyle: 'italic',
                fontSize: 13,
                color: 'var(--parchment)',
                opacity: 0.4,
                marginTop: 4,
              }}
            >
              still becoming.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
