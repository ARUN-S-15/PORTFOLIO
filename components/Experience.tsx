'use client'

import { ReactNode, useState } from 'react'
import { motion } from 'framer-motion'
import {
  LuBriefcase,
  LuTrophy,
  LuFileText,
  LuAward,
  LuGraduationCap,
} from 'react-icons/lu'
import { CREDENTIALS, CredentialItem } from '@/data/portfolio'
import styles from './Experience.module.css'

type FilterType = 'all' | CredentialItem['category']

const FILTERS: Array<{ id: FilterType; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'internship', label: 'Internships' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'publication', label: 'Publication' },
  { id: 'certification', label: 'Certifications' },
  { id: 'education', label: 'Education' },
]

const ICON_MAP: Record<CredentialItem['category'], ReactNode> = {
  internship: <LuBriefcase />,
  hackathon: <LuTrophy />,
  publication: <LuFileText />,
  certification: <LuAward />,
  education: <LuGraduationCap />,
}

export default function Experience() {
  const [filter, setFilter] = useState<FilterType>('all')

  const visibleItems =
    filter === 'all'
      ? CREDENTIALS
      : CREDENTIALS.filter((item) => item.category === filter)

  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">04 / Experience &amp; Credentials</span>
          <h2 className="section-title">Internships, Publications &amp; Milestones</h2>
          <p className="section-subtitle">
            Verified hands-on internships, hackathon builds, published work, certifications, and academic milestones.
          </p>
        </motion.div>

        <div className={styles.filterBar} role="tablist" aria-label="Filter credentials">
          {FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`${styles.filterBtn} ${filter === tab.id ? styles.filterBtnActive : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.timeline}>
          <div className={styles.rail} aria-hidden="true" />
          {visibleItems.map((item, idx) => (
            <motion.article
              key={item.id}
              className={styles.row}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <div className={`${styles.node} ${styles[`cat_${item.category}`]}`} aria-hidden="true">
                {ICON_MAP[item.category]}
              </div>

              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <div>
                    <span className={`${styles.typeTag} ${styles[`tag_${item.category}`]}`}>
                      {item.typeLabel}
                    </span>
                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.org}>{item.organization}</p>
                  </div>
                  <span className={styles.period}>{item.period}</span>
                </div>

                <p className={styles.summary}>{item.summary}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <div className={styles.highlights}>
                    {item.highlights.map((hl) => (
                      <span key={hl} className={styles.highlightBadge}>
                        {hl}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
