'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

type Publication = { title: string; venue: string }

type Experience = {
  role: string
  company: string
  period: string
  detail: string
  tag: string
  publications?: Publication[]
}

const companyStyle = {
  display: 'block',
  textAlign: 'center' as const,
  marginTop: 8,
  fontFamily: 'var(--font-garamond), serif',
  fontSize: 'clamp(14px, 1.3vw, 19px)',
  letterSpacing: '0.12em',
  textTransform: 'uppercase' as const,
  color: 'var(--parchment)',
  opacity: 0.78,
  fontWeight: 500,
}

const experiences: Experience[] = [
  {
    role: 'Applied AI and Analytics Intern',
    company: 'GrowYT',
    period: 'Apr 2025 – Jun 2025',
    detail: 'The question was simple: what actually makes AI adoption work? The answer required building everything from scratch: data pipeline, statistical models, industry analysis across four sectors, go-to-market frameworks. My findings shaped how client organizations structured their AI investments.',
    tag: 'analytics · strategy · insight',
  },
  {
    role: 'AI/ML Intern',
    company: 'Indian Institute of Technology, Patna',
    period: 'Jan 2024 – Jan 2025',
    detail: "Most AI projects live in spreadsheets. This one lived in hospitals. Spent a year building a clinical AI pipeline with neurosurgeons and researchers. Engineered two novel deep learning architectures, built a 1,000-scan dataset from scratch, and developed a system to support 1,500+ brain surgery cases annually. Published twice. Still the proudest thing I've made.",
    tag: 'healthcare · research · publication',
  },
  {
    role: 'AI and Research Intern',
    company: 'Sardar Patel Institute of Technology',
    period: 'Aug 2024 – Jun 2025',
    detail: "Deepfakes are a problem that feels distant until it isn't. Built a hybrid architecture combining three model families, 93% accuracy, 40% improvement in cross-dataset generalization, and Grad-CAM explainability that made the outputs auditable for ethical AI compliance.",
    tag: 'detection · architecture · ethics',
  },
]

const projects = [
  {
    title: 'AutoDash',
    subtitle: 'National Data Science Hackathon',
    desc: 'Raw datasets → interactive dashboards in under 30 seconds.',
    url: 'https://autodash-gilt.vercel.app/',
  },
  {
    title: 'Virality Predictor',
    subtitle: 'SharkNinja AI Hackathon',
    desc: 'NLP-driven launch readiness scores for consumer products.',
    url: 'https://viralitypredictorvibe.vercel.app/',
  },
  {
    title: 'Claude Code in Action',
    subtitle: 'Anthropic · Verified Certificate',
    desc: 'Agentic AI development workflows with Claude Code.',
    url: 'https://verify.skilljar.com/c/8ztetjrbcpew',
  },
]

export default function ThePast() {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const inView = useInView(textRef, { once: true, amount: 0.06 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ minHeight: '140vh' }}>
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110 will-change-transform">
        <Image src="/images/andyfinal.png" alt="" fill className="object-cover object-center" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0" style={{ background: 'rgba(175,110,30,0.67)' }} />

      <div
        ref={textRef}
        className="relative z-10 w-full flex flex-col justify-center items-center px-6"
        style={{ minHeight: '140vh', paddingTop: '8rem', paddingBottom: '6rem' }}
      >
        <div style={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>

          <motion.span
            className="diary-stamp"
            style={{ display: 'block', marginBottom: 8 }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.65 } : {}}
            transition={{ duration: 0.8 }}
          >
            posted under: proof i existed
          </motion.span>

          <motion.span
            className="diary-dingbat"
            style={{ marginBottom: 24, letterSpacing: '0.6em' }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.4 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            · · ·
          </motion.span>

          <motion.h2
            className="diary-title"
            style={{ fontSize: 'clamp(48px, 7vw, 100px)', marginBottom: 40 }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            THE PAST
          </motion.h2>

          {/* Experience entries */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company + exp.role}
                style={{ marginBottom: i < experiences.length - 1 ? 44 : 0 }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.4 + i * 0.22 }}
              >
                <div className="diary-rule" style={{ marginBottom: 20 }} />

                <span className="diary-stamp" style={{ display: 'block', textAlign: 'center', marginBottom: 8 }}>
                  [{exp.period}]
                </span>

                <h3
                  className="diary-title"
                  style={{ fontSize: 'clamp(24px, 3.2vw, 46px)', display: 'block', textAlign: 'center' }}
                >
                  {exp.role}
                </h3>

                <span style={companyStyle}>{exp.company}</span>

                <div style={{ width: 40, height: 1, background: 'rgba(205,175,220,0.2)', margin: '14px auto' }} />

                <p
                  className="diary-body"
                  style={{ fontStyle: 'italic', textAlign: 'center', maxWidth: 500, margin: '0 auto' }}
                >
                  {exp.detail}
                </p>

                {/* Publications — IIT Patna only */}
                {exp.publications && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      gap: '20px 40px',
                      marginTop: 20,
                    }}
                  >
                    {exp.publications.map((pub) => (
                      <div key={pub.title} style={{ textAlign: 'center' }}>
                        <span
                          className="diary-title"
                          style={{ fontSize: 'clamp(18px, 2vw, 28px)', display: 'block' }}
                        >
                          {pub.title}
                        </span>
                        <span style={{ ...companyStyle, fontSize: 'clamp(12px, 1.1vw, 16px)', marginTop: 4 }}>
                          {pub.venue}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <span
                  className="diary-dingbat"
                  style={{ marginTop: 14, opacity: 0.35, fontSize: '0.62rem', letterSpacing: '0.4em' }}
                >
                  {exp.tag}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <motion.span
            className="diary-dingbat"
            style={{ display: 'block', margin: '44px auto', letterSpacing: '0.8em' }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.4 } : {}}
            transition={{ duration: 1, delay: 1.1 }}
          >
            ✦ · ✦
          </motion.span>

          {/* Projects */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 1.2 }}
          >
            <span
              style={{
                display: 'block',
                textAlign: 'center',
                marginBottom: 4,
                fontFamily: 'Courier New, monospace',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                color: 'var(--parchment)',
                opacity: 0.88,
                textTransform: 'uppercase',
              }}
            >
              agentic ai workflows · selected experiments
            </span>
            <span
              style={{
                display: 'block',
                textAlign: 'center',
                marginBottom: 28,
                fontFamily: 'var(--font-garamond), serif',
                fontSize: '0.65rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--parchment)',
                opacity: 0.55,
              }}
            >
              built, shipped &amp; certified
            </span>

            {/* Horizontal row — no wrapping */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                flexWrap: 'nowrap',
                gap: '0 36px',
                overflowX: 'auto',
              }}
            >
              {projects.map((p) => (
                <div key={p.title} style={{ textAlign: 'center', minWidth: 120, flex: '1 1 0' }}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="diary-link diary-title"
                    style={{ fontSize: 'clamp(20px, 2.4vw, 36px)', display: 'block', cursor: 'none' }}
                  >
                    {p.title}
                  </a>
                  <span
                    style={{
                      display: 'block',
                      marginTop: 6,
                      fontFamily: 'var(--font-garamond), serif',
                      fontSize: '0.62rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--parchment)',
                      opacity: 0.58,
                    }}
                  >
                    {p.subtitle}
                  </span>
                  <p
                    style={{
                      marginTop: 8,
                      fontFamily: 'Courier New, monospace',
                      fontSize: '0.6rem',
                      letterSpacing: '0.04em',
                      color: 'var(--blush)',
                      opacity: 0.72,
                      lineHeight: 1.65,
                      fontStyle: 'italic',
                    }}
                  >
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
