'use client'

import { motion } from 'framer-motion'

interface Props { numeral: string; label: string }

export default function SectionDivider({ numeral, label }: Props) {
  return (
    <div className="py-10 px-8 lg:px-16 flex flex-col items-center gap-3" style={{ background: 'var(--deep)' }}>
      <motion.div
        className="flex flex-col items-center gap-3 w-full max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <div className="diary-rule" />
        <span className="diary-dingbat">✦ · ✦</span>
        <span className="diary-stamp">{numeral} — {label}</span>
        <div className="diary-rule" />
      </motion.div>
    </div>
  )
}
