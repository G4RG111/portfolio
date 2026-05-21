'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const bodyText = `A Computer Science degree and a Master's in Engineering Management from Tufts. The plan, as far as there is one, is this: to build things that matter and get paid well for it. To sit at tables where decisions are made and have something worth saying. To work at the intersection of AI, product, and creativity.`

const roles = ['Agentic AI Workflows', 'AI Product Management']

export default function TheFuture() {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const inView = useInView(textRef, { once: true, amount: 0.2 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110 will-change-transform">
        <Image src="/images/marriefinal.png" alt="" fill className="object-cover object-center" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0" style={{ background: 'rgba(110,160,80,0.62)' }} />

      <div
        ref={textRef}
        className="relative z-10 w-full min-h-screen flex flex-col justify-center items-center py-20 px-6"
      >
        <div style={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>

          <motion.span
            className="diary-stamp"
            style={{ display: 'block', marginBottom: 8 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.65 } : {}}
            transition={{ duration: 0.8 }}
          >
            posted under: where I am going
          </motion.span>

          <motion.span
            className="diary-dingbat"
            style={{ marginBottom: 24, letterSpacing: '0.6em' }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.4 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            ✦
          </motion.span>

          <motion.h2
            className="diary-title"
            style={{ fontSize: 'clamp(44px, 7vw, 100px)', marginBottom: 32 }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            THE AMBITION
          </motion.h2>

          <motion.p
            style={{
              fontFamily: 'var(--font-garamond), serif',
              fontStyle: 'italic',
              fontSize: 'clamp(16px, 1.25vw, 20px)',
              lineHeight: 1.88,
              color: 'var(--parchment)',
              opacity: 0.78,
              textAlign: 'center',
              marginBottom: 36,
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 0.78, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.4 }}
          >
            {bodyText}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.85 }}
          >
            <span className="diary-caption" style={{ display: 'block', marginBottom: 14 }}>
              roles I am interested in
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 20px', justifyContent: 'center' }}>
              {roles.map((role) => (
                <span
                  key={role}
                  style={{
                    fontFamily: 'Courier New, monospace',
                    fontSize: 'clamp(13px, 1.4vw, 18px)',
                    letterSpacing: '0.08em',
                    color: 'var(--parchment)',
                    opacity: 0.9,
                    border: '1px solid rgba(205,175,220,0.35)',
                    padding: '8px 20px',
                    borderRadius: 2,
                  }}
                >
                  {role}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.span
            className="diary-stamp"
            style={{ display: 'block', marginTop: 36, opacity: 0.4 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.4 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
          >
            Tufts University · Engineering Management · 2027
          </motion.span>
        </div>
      </div>
    </section>
  )
}
