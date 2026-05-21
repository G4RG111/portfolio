'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110 will-change-transform">
        <Image
          src="/images/fleabagfinal.png"
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0" style={{ background: 'rgba(42,22,125,0.68)' }} />

      <div className="relative z-10 flex flex-col items-center justify-center h-screen text-center px-6">

        {/* Name line — 32px, above the headline */}
        <motion.div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.75rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '1.4rem',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-garamond), serif',
              fontStyle: 'italic',
              fontSize: 32,
              color: 'var(--parchment)',
              opacity: 0.88,
              lineHeight: 1,
            }}
          >
            Gargi Kadam
          </span>
          <span
            style={{
              fontFamily: 'var(--font-garamond), serif',
              fontStyle: 'italic',
              fontSize: 18,
              color: 'var(--blush)',
              opacity: 0.72,
              textDecoration: 'line-through',
              textDecorationColor: 'rgba(201,160,187,0.6)',
            }}
          >
            self portrait
          </span>
          <span
            style={{
              fontFamily: 'var(--font-garamond), serif',
              fontStyle: 'italic',
              fontSize: 18,
              color: 'var(--parchment)',
              opacity: 0.72,
            }}
          >
            a portfolio
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="diary-title"
          style={{ fontSize: 'clamp(52px, 8.5vw, 130px)', marginBottom: '1.6rem' }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
        >
          WHO AM I ANYWAY?
        </motion.h1>

        {/* Sub-line */}
        <motion.p
          style={{
            fontFamily: 'var(--font-garamond), serif',
            fontStyle: 'italic',
            fontSize: 'clamp(14px, 1.15vw, 18px)',
            lineHeight: 1.7,
            color: 'var(--parchment)',
            opacity: 0.52,
            maxWidth: 400,
            marginBottom: 52,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.52 }}
          transition={{ duration: 1.2, delay: 0.85 }}
        >
          trying to archive a self in progress.
        </motion.p>

        {/* Rotating resume circle */}
        <motion.div
          style={{ position: 'relative', width: 178, height: 178 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 1.2 }}
        >
          <svg
            viewBox="0 0 200 200"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              animation: 'spin 20s linear infinite',
            }}
          >
            <defs>
              <path id="resume-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text
              fill="var(--blush)"
              fontFamily="'Courier New', Courier, monospace"
              fontSize="10"
              letterSpacing="3.5"
              opacity="0.85"
            >
              <textPath href="#resume-circle">
                AM I MY RESUME? AM I MY RESUME? AM I MY RESUME? AM I MY RESUME?{'   '}
              </textPath>
            </text>
          </svg>

          <a
            href="/Gargi Kadam Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              cursor: 'none',
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: '50%',
                border: '1px solid rgba(205,175,220,0.22)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: 'Courier New, monospace',
                  fontSize: '0.56rem',
                  letterSpacing: '0.11em',
                  color: 'var(--parchment)',
                  textTransform: 'uppercase',
                  lineHeight: 1.75,
                  textAlign: 'center',
                  opacity: 0.88,
                }}
              >
                DOWNLOAD<br />RESUME
              </span>
              <div style={{ width: 20, height: 1, background: 'rgba(205,175,220,0.5)' }} />
            </div>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ opacity: [0, 0.3, 0.5, 0.3] }}
        transition={{ delay: 2.2, duration: 2.8, repeat: Infinity }}
      >
        <span className="diary-stamp">scroll</span>
        <div style={{ width: 1, height: 28, background: 'rgba(201,160,187,0.3)' }} />
      </motion.div>
    </section>
  )
}
